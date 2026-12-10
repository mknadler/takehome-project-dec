export const formatDatetimeForDisplay = (datetime: string | number) => {
  if (datetime && datetime !== "0") {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "full",
      timeStyle: "long",
    }).format(new Date(datetime))
  }
}