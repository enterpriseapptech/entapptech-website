import ProductsPageUI from "@/components/page/ProductsPageUI";
import { Metadata } from "next";
import { seoContent } from "@/utils/content";


export const metadata: Metadata = {
  title: seoContent.products.title,
};


const Products = () => {
  return <ProductsPageUI />;
};

export default Products;
