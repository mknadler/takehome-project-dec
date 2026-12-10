// It would be better ux if this did a "time ago" deal, maybe using the Intl.RelativeTimeFormat API
export const formatDatetimeForDisplay = (datetime: string | number) => {
  if (datetime && datetime !== "0") {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "full",
      timeStyle: "long",
    }).format(new Date(datetime))
  }
}