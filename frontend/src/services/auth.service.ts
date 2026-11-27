const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL


type LoginCredentials = {
  email: string
  password: string
}


/**
 * Login user
 */
export async function login(
  credentials: LoginCredentials
) {
  const response = await fetch(
    `${API_BASE_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body:
        JSON.stringify(
          credentials
        ),
    }
  )


  const data =
    await response.json()


  if (!response.ok) {
    throw new Error(
      data.message ||
        "Login failed"
    )
  }


  return data
}


/**
 * Get currently authenticated user
 */
export async function getMe(
  token: string
) {
  const response = await fetch(
    `${API_BASE_URL}/auth/me`,
    {
      method: "GET",

      headers: {
        Authorization:
          `Bearer ${token}`,
      },
    }
  )


  const data =
    await response.json()


  if (!response.ok) {
    throw new Error(
      data.message ||
        "Authentication failed"
    )
  }


  return data
}