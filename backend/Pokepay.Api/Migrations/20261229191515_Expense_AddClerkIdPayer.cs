using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Pokepay.Api.Migrations
{
    /// <inheritdoc />
    public partial class Expense_AddClerkIdPayer : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ClerkIdPayer",
                table: "Expenses",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ClerkIdPayer",
                table: "Expenses");
        }
    }
}
