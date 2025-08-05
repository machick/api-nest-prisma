pnpm add -D prisma
pnpm prisma init
pnpm add @prisma/client
pnpm prisma migrate dev --name init
pnpm prisma studio
