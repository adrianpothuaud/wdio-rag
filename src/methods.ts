import { addSelectorCacheItem, retrieveWorkingSelectorsFromCache, updateSelectorCacheItem } from "./cache"
import { askOllama } from "./ollama"
import { getConditionVerificationPrompt, getSelectorGeneratorPrompt } from "./prompts"
import { OllamaSelectorResponse, SelectorCacheItem } from "./types"

export async function generateSelector(params: { elementDescription: string, pageTitle: string, pageSource: string, cachedItems?: SelectorCacheItem[] | null }): Promise<string | null> {
  console.log("Generating selector with Ollama...")
  const { elementDescription, pageTitle, pageSource, cachedItems = null } = params
  const prompt = getSelectorGeneratorPrompt({ elementDescription, pageTitle, pageSource, cachedItems })
  try {
    const response = await askOllama<OllamaSelectorResponse>(prompt)
    console.log("Ollama response:", {
      model: response.data.model,
      response: response.data.response,
      done: response.data.done
    })
    if (response) {
      const responseSelector = JSON.parse((response.data.response as string).replace(/\\n/g, "")) as {
        selector: string
      }
      console.log("Response selector:", responseSelector)
      if (responseSelector) {
        return responseSelector.selector
      }
      else {
        console.log("No selector found in the response.")
        return null
      }
    } else {
      console.log("No response.")
      return null
    }
  } catch (e) {
    console.error("Error generating selector...", e)
    return null
  }
}

export async function select(elementDescription: string): Promise<ChainablePromiseElement> {
  const pageTitle = await browser.getTitle()
  const cachedItems = retrieveWorkingSelectorsFromCache({ elementDescription, pageTitle })

  console.log(`Selecting element: "${elementDescription}" on page: "${pageTitle}"`)

  if (cachedItems) {
    console.log(`Found ${cachedItems.length} cached selectors for "${elementDescription}". Trying them in order.`)
    for (let index = 0; index < cachedItems.length; index++) {
      const cachedItem = cachedItems[index]
      console.log(`Using cached selector for "${elementDescription}": ${cachedItem.selector}`)
      const elem = $(cachedItem.selector)
      if (await elem.isExisting()) {
        console.log(`Element "${elementDescription}" found using cached selector.`)
        updateSelectorCacheItem(cachedItem.id, { working: true })
        return elem
      }
      else {
        console.log(`Cached selector for "${elementDescription}" did not find the element.`)
        updateSelectorCacheItem(cachedItem.id, { working: false })
      }
    }
  } else {
    console.log(`No cached selector found for "${elementDescription}".`)
  }

  const pageSource = await browser.getPageSource()
  const newSelector = await generateSelector({
    elementDescription,
    pageTitle,
    pageSource
  })

  if (newSelector) {
    console.log(`Generated new selector for "${elementDescription}": ${newSelector}`)
    const elem = $(newSelector)
    if (await elem.isExisting()) {
      console.log(`Element "${elementDescription}" found using generated selector.`)
      addSelectorCacheItem({ elementDescription, pageTitle, selector: newSelector, working: true })
      return elem
    } else {
      console.log(`Generated selector for "${elementDescription}" did not find the element.`)
      addSelectorCacheItem({ elementDescription, pageTitle, selector: newSelector, working: false })
    }
  } else {
    console.log(`Failed to generate a new selector for "${elementDescription}".`)
  }

  throw new Error(`Element "${elementDescription}" not found using cached or backup selectors.`)
}

export async function verify(conditionDescription: string): Promise<boolean> {
  console.log(`Verifying condition: ${conditionDescription}`)

  const pageSource = await browser.getPageSource()
  const prompt = getConditionVerificationPrompt({ conditionDescription, pageSource })

  try {
    const response = await askOllama<{ model: string; response: string; done: boolean }>(prompt)
    console.log("Ollama response:", {
      model: response.data.model,
      response: response.data.response,
      done: response.data.done
    })
    if (response) {
      const result = JSON.parse((response.data.response as string).replace(/\\n/g, "")) as { result: boolean }
      console.log("Verification result:", result)
      return result.result
    } else {
      console.log("No response.")
      return false
    }
  } catch (e) {
    console.error("Error verifying condition...", e)
    return false
  }
}

export async function waitFor(conditionDescription: string, timeout = 10000, interval = 500): Promise<void> {
  await browser.waitUntil(async () => {
    return await verify(conditionDescription)
  }, {
    timeout,
    interval,
    timeoutMsg: `Condition "${conditionDescription}" not met within ${timeout} ms`
  })
}

export async function inputText(elementDescription: string, text: string): Promise<void> {
  const elem = await select(elementDescription)
  await elem.setValue(text)
}

export async function clickElement(elementDescription: string): Promise<void> {
  const elem = await select(elementDescription)
  await elem.click()
}