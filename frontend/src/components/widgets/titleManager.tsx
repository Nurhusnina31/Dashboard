import {useEffect,} from "react"

import {useLocation,} from "react-router-dom"


const ROUTE_TITLES:
  Record<string, string> = {

  "/overview":"Overview",
  "/dashboard":"Dashboard",
  "/devices":"Devices",
  "/profile":"Profile",
  "/users":"User Management",
  "/activity-logs":"Activity Logs",

}


const APP_NAME ="Air Quality Monitoring"


function titleManager() {

  const {
    pathname,
  } =
    useLocation()


  useEffect(() => {

    const normalizedPath =
      pathname
        .replace(
          /^\/admin/,
          ""
        )
        .replace(
          /^\/user/,
          ""
        )


    const pageTitle =
      ROUTE_TITLES[
        normalizedPath
      ]


    document.title =
      pageTitle

        ? `${pageTitle} - ${APP_NAME}`

        : APP_NAME

  }, [
    pathname,
  ])


  return null

}


export default titleManager