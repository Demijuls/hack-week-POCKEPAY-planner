using System;
using Pokepay.Api.Dtos;
using Pokepay.Api.Models;

namespace Pokepay.Api.Mappers;

public static class MemberMappers
{
  public static MemberResponse ToResponse(this Member member) => new(member.ClerkId, member.JoinedAt);

}
