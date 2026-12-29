using System;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Common;
using System.Security.Claims;


namespace Pokepay.Api.Controllers;

[ApiController]
[Authorize(Policy = "from-app")]
public abstract class ApiControllerBase : ControllerBase
{

  protected string ClerkId => User.FindFirstValue("sub") ?? throw new InvalidOperationException("No 'sub' claim");
  protected ActionResult HandleResult<T>(ServiceResult<T> result)
  {
    if (result.Success)
    {
      //if (result.Data == null)return NoContent();
      //return Ok(result.Data);
      return result.HasData ? Ok(result.Data) : NoContent();
    }
    var errorPayload = new { errors = new { body = new[] { result.Error } } };

    return result.ErrorType switch
    {
      ServiceErrorType.NotFound => NotFound(errorPayload),
      ServiceErrorType.Unauthorized => Unauthorized(errorPayload),
      ServiceErrorType.Forbidden => Forbid(),
      ServiceErrorType.Validation => UnprocessableEntity(errorPayload),
      ServiceErrorType.Conflict => Conflict(errorPayload),
      _ => BadRequest(errorPayload)
    };

  }
}
