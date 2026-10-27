type CsvValue =
  | string
  | number
  | boolean
  | null
  | undefined


const escapeCsvValue = (
  value: CsvValue
) => {

  const text =
    String(value ?? "")

  return `"${text.replace(
    /"/g,
    '""'
  )}"`
}

//the function can be reused by -all readings,activity logs,dashboard if needed.
export function downloadCsv(
  filename: string,
  headers: CsvValue[],
  rows: CsvValue[][]
) {

  const csvContent = [
    headers,
    ...rows,
  ]
    .map(
      (row) =>
        row
          .map(escapeCsvValue)
          .join(",")
    )
    .join("\n")


  /*
    BOM helps Excel display
    UTF-8 text correctly.
  */

  const blob =
    new Blob(
      [
        "\uFEFF",
        csvContent,
      ],
      {
        type:
          "text/csv;charset=utf-8;",
      }
    )


  const url =
    URL.createObjectURL(blob)


  const link =
    document.createElement("a")


  link.href = url

  link.download =
    filename.endsWith(".csv")
      ? filename
      : `${filename}.csv`


  document.body.appendChild(link)

  link.click()

  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}