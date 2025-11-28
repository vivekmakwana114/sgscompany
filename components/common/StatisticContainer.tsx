 import React from 'react'

const StatisticContainer = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 px-6 md:px-16 py-10 text-left">

      <div className="flex flex-col items-left md:items-center min-h-[110px]">
        <h3 className="text-primary text-4xl md:text-5xl font-bold leading-none">
          25+
        </h3>
        <p className="text-black text-sm md:text-lg mt-4 leading-tight">
          Years of Experience
        </p>
      </div>

      <div className="flex flex-col items-left md:items-center min-h-[110px]">
        <h3 className="text-primary text-4xl md:text-5xl font-bold leading-none">
          500+
        </h3>
        <p className="text-black text-sm md:text-lg mt-4 leading-tight">
          Active Customers
        </p>
      </div>

      <div className="flex flex-col items-left md:items-center min-h-[110px]">
        <h3 className="text-primary text-4xl md:text-5xl font-bold leading-none">
          1200+
        </h3>
        <p className="text-black text-sm md:text-lg mt-4 leading-tight">
          Products Offered
        </p>
      </div>

      <div className="flex flex-col items-left md:items-center min-h-[110px]">
        <h3 className="text-primary text-4xl md:text-5xl font-bold leading-none">
          98%
        </h3>
        <p className="text-black text-sm md:text-lg mt-4 leading-tight">
          Client Retention Rate
        </p>
      </div>

    </div>
  )
}

export default StatisticContainer;
