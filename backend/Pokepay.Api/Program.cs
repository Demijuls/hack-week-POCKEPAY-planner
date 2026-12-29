using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.VisualBasic;
using Pokepay.Api.Context;
using Pokepay.Api.Seeder;
using Pokepay.Api.Services;

var builder = WebApplication.CreateBuilder(args);

var allowedOrigins = builder.Configuration
    .GetSection("AllowedOrigins")
    .Get<string[]>() ?? throw new InvalidOperationException("Please configure allowed origins");
if (allowedOrigins.Length == 0)
{
    throw new InvalidOperationException("Allowed origins need to have at least one origin");
}

builder.Services.AddCors(opts => opts.AddDefaultPolicy(policy =>
{
    policy.WithOrigins(allowedOrigins).AllowAnyHeader().AllowAnyMethod();
}));

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddScoped<IBudgetService, BudgetService>();
builder.Services.AddDbContext<AppDBContext>(opts => opts.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
// builder.Services.AddDbContext<AppDBContext>(opts => opts.UseInMemoryDatabase("Wist"));
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(jwtOpts =>
{
    jwtOpts.Authority = builder.Configuration["Clerk:Authority"];
    jwtOpts.TokenValidationParameters.ValidateAudience = false;
    jwtOpts.MapInboundClaims = false;
});
builder.Services.AddAuthorization(opts =>
{
    opts.AddPolicy(
        "from-app",
        policy => policy.RequireClaim("azp", builder.Configuration["Clerk:AuthorizedParty"]!)
    );
});


var app = builder.Build();


using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDBContext>();
    await db.Database.MigrateAsync();
    // BudgetSeeder.AddBudget(scope.ServiceProvider.GetRequiredService<AppDBContext>());
}
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors();


app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();