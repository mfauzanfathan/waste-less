import { getRequestConfig } from "next-intl/server"

import en from "../messages/en.json"
import id from "../messages/id.json"

export default getRequestConfig(async ({ locale }) => {

  const currentLocale = locale === "id" ? "id" : "en"

  return {
    locale: currentLocale,
    messages: currentLocale === "id" ? id : en
  }
})