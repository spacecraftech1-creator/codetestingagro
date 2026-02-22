import React from 'react';

const SupplierMap = () => {
  return (
    <div className="bg-cream rounded-2xl p-2 shadow-md flex flex-col h-[45%]">
      <div className="h-full w-full rounded-xl bg-gray-200 overflow-hidden relative">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQabncocElKLFEQW7ogcq87JMVeIukJkfiZRQ18iUiN4RY7cgdjg_4d5QeZV2bnTq3FA4sQcoYk4nsjFZ4VFOOAqUniX6J2onOY3wUuWY4MU2ebwyFslBfMky5fE3-KLtp9Mm2yyDinwVVptHY6-qAVrsExBipppctrkfo7wE6SAYnXgq6aMbHT5N9a3Xh2LTzirxgFdoPIokb_UxVIym1dFKdmcP97vSGUaHOQW8UJNoNt-2_8lTly5vUOmkQY33Hgmbix22Ckak')",
            filter: "saturate(0.8) contrast(1.1)"
          }}
        ></div>
        <div className="absolute top-3 left-3 bg-white p-1 rounded shadow flex flex-col gap-1">
          <div className="w-6 h-6 flex items-center justify-center font-bold text-gray-600 border-b">+</div>
          <div className="w-6 h-6 flex items-center justify-center font-bold text-gray-600">-</div>
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <span className="material-symbols-outlined text-blue-600 text-3xl drop-shadow-md">my_location</span>
        </div>
        <div className="absolute top-1/3 left-1/3 transform">
          <span className="material-symbols-outlined text-deep-olive text-4xl drop-shadow-md animate-bounce">location_on</span>
        </div>
        <div className="absolute bottom-1/4 right-1/3 transform">
          <span className="material-symbols-outlined text-gray-500 text-3xl drop-shadow-md">storefront</span>
        </div>
      </div>
      <div className="mt-2 px-2 flex justify-between items-center">
        <span className="text-xs font-bold text-gray-500 uppercase">Radius: 25km</span>
        <span className="text-xs font-bold text-deep-olive">3 Suppliers Found</span>
      </div>
    </div>
  );
};

export default SupplierMap;
