import { categories } from "../../assets/data/data";

const CategoryDisplay = () => {
  // TODO Change all sm: to lg: 
  return (
    <>
      <div className="w-full lg:flex lg:flex-row gap-2 lg:h-[18vh] hidden">
        {categories.map((category, index) => (
          <div
            key={index}
            className="group relative w-1/3 hover:cursor-pointer"
          >
            <img
              src={category.img}
              alt={category.name}
              className="w-full h-full object-cover"
            />
            <div className="w-full h-full bg-black/70 absolute inset-0 flex justify-center items-center group-hover:bg-black/45 transition-colors duration-300 ease-in-out">
              <h2 className="zen-old-mincho-semibold text-white text-3xl group-hover:text-6xl lg:text-5xl font-bold text-center transition-all duration-200 ease-in-out">
                {category.name}
              </h2>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full flex flex-row gap-2 h-[20vh] lg:hidden">
        <div className="w-1/2 flex flex-col gap-2">
          {categories.slice(0, 2).map((category, index) => (
            <div
              key={index}
              className="group relative w-full h-[calc(50%-4px)] hover:cursor-pointer"
            >
              <img
                src={category.img}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="w-full h-full bg-black/70 absolute inset-0 flex justify-center items-center  transition-colors duration-300 ease-in-out">
                <h2
                  className={`zen-old-mincho-semibold text-white ${
                    index === 0 ? "text-2xl md:text-4xl" : "text-3xl md:text-4xl"
                  } font-bold text-center transition-all duration-200 ease-in-out`}
                >
                  {category.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <div className="w-1/2 flex flex-col gap-2">
          {categories.slice(2).map((category, index) => (
            <div
              key={index}
              className="group relative w-full h-[calc(50%-4px)] hover:cursor-pointer"
            >
              <img
                src={category.img}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="w-full h-full bg-black/70 absolute inset-0 flex justify-center items-center  transition-colors duration-300 ease-in-out">
                <h2
                  className={`zen-old-mincho-semibold text-white ${
                    index === 0 ? "text-2xl md:text-4xl" : "text-3xl md:text-4xl"
                  } font-bold text-center transition-all duration-200 ease-in-out`}
                >
                  {category.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CategoryDisplay;
