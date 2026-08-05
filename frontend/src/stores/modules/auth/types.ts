export type User = {
    id: string
    email: string
    name: string
}

export type AuthState = {
    user: User | null
    token: string | null
    loading: boolean
    error: string | null
}

export type LoginCredentials = {
    email: string
    password: string
}

export type RegisterCredentials = {
    email: string
    password: string
    name: string
}
