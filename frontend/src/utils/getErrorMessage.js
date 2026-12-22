// API error
const getErrorMessage = (error) => {
  const data = error.response?.data;

  // validation errors list
  if (data?.errors?.length) return data.errors.join(", ");

  // backend single error message
  if (data?.message) return data.message;

  // didn't get any error message from backend, return generic message
  return "Something went wrong. Please try again later.";
};

export default getErrorMessage;