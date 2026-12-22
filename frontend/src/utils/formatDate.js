import { DATE_LOCALE, DATE_OPTIONS } from "../constants/appConstants";

// API date readable
const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString(DATE_LOCALE, DATE_OPTIONS);
};

export default formatDate;