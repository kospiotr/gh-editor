import { NuxtAuthHandler } from '#auth'
import GithubProvider from 'next-auth/providers/github'

export default NuxtAuthHandler({
    secret: useRuntimeConfig().authSecret,
    providers: [
        // @ts-ignore
        GithubProvider.default ? GithubProvider.default({
            clientId: useRuntimeConfig().githubClientId,
            clientSecret: useRuntimeConfig().githubClientSecret,
            authorization: { params: { scope: 'read:user user:email repo' } }
        }) : GithubProvider({
            clientId: useRuntimeConfig().githubClientId,
            clientSecret: useRuntimeConfig().githubClientSecret,
            authorization: { params: { scope: 'read:user user:email repo' } }
        })
    ],
    callbacks: {
        async jwt({ token, account }) {
            if (account) {
                token.accessToken = account.access_token
            }
            return token
        },
        async session({ session, token }) {
            // @ts-ignore
            session.accessToken = token.accessToken
            // @ts-ignore
            session.user.id = token.sub
            return session
        }
    },
    debug: process.env.NODE_ENV === 'development',
    pages: {
        signIn: '/'
    }
})
