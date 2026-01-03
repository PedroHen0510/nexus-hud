import {prisma} from '../../lib/prisma';

interface FindOrCreateSteamUserInput {
  steamId: string;
  username: string;
  avatarUrl: string;
}

export class AuthService {
  // OAuth Steam, criação de usuário e JWT virão aqui depois
  // Busca um usuário pelo steamId, se não existir cria o User e a Account Steam
  async findOrCreateUserBySteam(
    data: FindOrCreateSteamUserInput)
  {
    const { steamId, username, avatarUrl } = data;

    //Verifica se já existe uma conta Steam vinculada
    const existingAccount = await prisma.account.findUnique({
      where: {
        provider_providerAccountId: {
          provider: 'steam',
          providerAccountId: steamId,
        }
      },
      include: {
        user: true,
      }
    });

    // Se existir, retorna o usuário associado
    if (existingAccount) {
      return existingAccount.user;
    }
    // Se não existir, cria um novo usuário e a conta Steam vinculada
    const user = await prisma.user.create({
      data: {
        username,
        avatarUrl,
      },
    });
    // Cria a conta Steam vinculada ao novo usuário
    await prisma.account.create({
      data: {
        provider: 'steam',
        providerAccountId: steamId,
        userId: user.id,
      },
    });
    // Retorna o novo usuário criado
    return user;  

  }
}
