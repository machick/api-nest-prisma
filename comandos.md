pnpm add -D prisma
pnpm prisma init
pnpm add @prisma/client
// aca 1:
pnpm prisma migrate dev --name init
pnpm prisma studio
---

1 ==>
salio mal algo y tuve que tirar este comando para "resetear" o eliminar la base de datos de desarrollo

prisma migrate reset