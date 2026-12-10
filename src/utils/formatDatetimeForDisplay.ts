export const formatDatetimeForDisplay = (datetime) => {
  if (datetime && datetime !== 0) {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "full",
      timeStyle: "long",
    }).format(datetime)
  }
}