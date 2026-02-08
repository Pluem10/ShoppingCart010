import ProductItem from "../components/ProductItem";
import AddProductForm from "../components/AddProductForm";
import { useSelector } from "react-redux";

const Home = () => {
  const products = useSelector((state) => state.products);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#120016] to-[#1a0022]
                    text-purple-100">

      <div className="max-w-[1300px] mx-auto py-12 px-6">

       

        <div className="flex flex-col lg:flex-row gap-12">

          {/* Product List */}
          <div
            className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {products.map((item, index) => (
              <ProductItem key={index} product={item} />
            ))}
          </div>

          {/* Add Product */}
          <aside
            className="lg:w-[340px] flex-shrink-0
                       bg-[#140018]/80 backdrop-blur
                       border border-purple-900
                       rounded-2xl p-6 shadow-xl shadow-purple-900/40"
          >

            <AddProductForm />
          </aside>

        </div>
      </div>
    </div>
  );
};

export default Home;
