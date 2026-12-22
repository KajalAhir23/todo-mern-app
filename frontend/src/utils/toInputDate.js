// API date in YYYY-MM-DD format 
const toInputDate = (dateString) => (dateString ? dateString.slice(0, 10) : "");

export default toInputDate;