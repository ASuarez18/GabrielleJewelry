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
lg:hidden