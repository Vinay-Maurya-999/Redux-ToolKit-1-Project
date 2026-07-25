import axios from "axios";

export async function ProductApi() {
  const res = await axios.get("https://fakestoreapi.com/products");
  console.log(res.data);
  return res.data;
}
