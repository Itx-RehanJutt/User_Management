using Microsoft.AspNetCore.Http;

namespace UserManagement.Application.Common;

public sealed class OperationResult<T>
{
    private OperationResult(bool isSuccess, T? value, string? error, int statusCode)
    {
        IsSuccess = isSuccess;
        Value = value;
        Error = error;
        StatusCode = statusCode;
    }

    public bool IsSuccess { get; }
    public T? Value { get; }
    public string? Error { get; }
    public int StatusCode { get; }

    public static OperationResult<T> Success(T value) => new(true, value, null, StatusCodes.Status200OK);

    public static OperationResult<T> Failure(string error, int statusCode) => new(false, default, error, statusCode);
}
