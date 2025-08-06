export const clean = (val: any) =>
      val !== undefined &&
      val !== null &&
      val !== "" &&
      val !== "null" &&
      val !== "undefined" &&
      val !== "default";