import { SelectorCacheItem } from "./types"

export const selectorGeneratorPromptTemplate = (params: {
    pageTitle: string,
    pageSource: string,
    elementDescription: string,
    cachedItems: SelectorCacheItem[] | null
}) => `
You are a web automation assistant. Given the following information, generate a precise webdriverio selector for the described element, anything robust that could be passed as an argument to the $ function.
The selector should be as specific as possible to avoid ambiguity, but also robust enough to handle minor changes in the DOM structure. Avoid using overly generic selectors that might match multiple elements.

Here is the information:
- Page Title: ${params.pageTitle}
- Element Description: ${params.elementDescription}
- Previous Selectors that did not work: ${params.cachedItems}
- Page Source:

"""
${params.pageSource}
"""

Make sure to analyze the page source carefully to identify unique attributes, classes, or structures that can help in crafting an effective selector.

Output the selector string only, without any additional text or explanation.
Example of a good selector: input#email
Example of a bad selector: //input[@type='text']

Remember, the goal is to provide a selector that is both accurate and resilient to changes in the webpage layout.

Please provide only the selector string in your response.

Example:
{
  "selector": "input#email"
}
`

export function getSelectorGeneratorPrompt(params: {
    pageTitle: string, 
    pageSource: string,
    elementDescription: string,
    cachedItems: SelectorCacheItem[] | null
}): string {
  return selectorGeneratorPromptTemplate(params)
}

export const conditionVerificationPromptTemplate = (params: {conditionDescription: string, pageSource: string}) => `
You are a web automation assistant. Given the following condition description, determine if it is true or false based on the current state of the web page.

Condition Description: ${params.conditionDescription}

Here is the current state of the web page:

"""
${params.pageSource}
"""

Output "true" if the condition is met, otherwise output "false".

Example:
{
  "result": true
}
`

export function getConditionVerificationPrompt(params: {conditionDescription: string, pageSource: string}): string {
  return conditionVerificationPromptTemplate(params)
}