import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/prisma"
import Credentials from 'next-auth/providers/credentials'
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials:{
        email:{label:"Email", type:"email"},
        password:{label:"password", type:"password"}
      },
      async authorize(credentials){
        if(!credentials.email || !credentials.password){
          return null
        }

        const user = await prisma.user.findUnique({
          where:{email:credentials.email  as string}
        })

        if(!user || !user.passwords){
          return null
        }

        const isMatch = await compare(credentials.password  as string, user.passwords)

        if(isMatch){
          return{
            id:user.id,
            email:user.email,
            name:user.name

          }
        }else{
          return null
        }
      }
    })
  ],
  adapter: PrismaAdapter(prisma),
})