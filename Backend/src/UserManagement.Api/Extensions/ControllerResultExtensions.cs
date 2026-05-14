using Microsoft.AspNetCore.Mvc;
using UserManagement.Api.Contracts;
using UserManagement.Application.Common;

namespace UserManagement.Api.Extensions;

public static class ControllerResultExtensions
{
    public static ActionResult ToErrorResult<T>(this ControllerBase controller, OperationResult<T> result)
    {
        var payload = new ErrorResponse(result.Error ?? "Request failed.");

        return result.StatusCode switch
        {
            StatusCodes.Status400BadRequest => controller.BadRequest(payload),
            StatusCodes.Status401Unauthorized => controller.Unauthorized(payload),
            StatusCodes.Status403Forbidden => controller.StatusCode(StatusCodes.Status403Forbidden, payload),
            StatusCodes.Status404NotFound => controller.NotFound(payload),
            StatusCodes.Status409Conflict => controller.Conflict(payload),
            _ => controller.StatusCode(result.StatusCode, payload),
        };
    }
}
