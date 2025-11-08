import { categories } from "../../assets/data/data";

const CategoryDisplay = () => {
  return (
    <>
      <div className="w-full sm:flex sm:flex-row gap-2 sm:h-[18vh] hidden">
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
              <h2 className="text-white text-3xl group-hover:text-6xl sm:text-5xl font-bold text-center transition-all duration-200 ease-in-out">
                {category.name}
              </h2>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full flex flex-row gap-2 h-[20vh] sm:hidden">
        <div className="group relative w-1/2 hover:cursor-pointer">
          <img
            src={categories[0].img}
            alt={categories[0].name}
            className="w-full h-full object-cover"
          />
          <div className="w-full h-full bg-black/70 absolute inset-0 flex justify-center items-center transition-colors duration-300 ease-in-out">
            <h2 className="text-white text-3xl font-bold text-center transition-all duration-200 ease-in-out">
              {categories[0].name}
            </h2>
          </div>
        </div>
        <div className="w-1/2 flex flex-col gap-2">
          {categories.slice(1).map((category, index) => (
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
                  className={`text-white ${
                    index === 0 ? "text-2xl" : "text-3xl"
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
