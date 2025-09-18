import axios, { AxiosResponse } from "axios"

export async function askOllama<T>(prompt: string): Promise<AxiosResponse<T>> {
  const response = await axios.post("http://localhost:11434/api/generate", {
    format: "json",
    model: "deepseek-coder-v2:latest",
    prompt,
    stream: false
  })
  return response as AxiosResponse<T>
}