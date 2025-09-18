import React, { useContext } from 'react'
import { AppContext } from '../context/AppContex'

const MyAppointments = () => {
    
    const { doctors } = useContext(AppContext)

    return (
        <div className="p-6 bg-gradient-to-b from-white to-gray-100 min-h-screen font-sans">
            <p className="text-2xl font-bold mb-6 text-gray-800">My Appointments</p>
            <div className="space-y-6">
                {doctors.slice(0, 2).map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-sm p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                        {/* Doctor Image */}
                        <div className="">
                            <img src={item.image} alt={item.name} className="w-32 bg-indigo-50 object-cover" />
                        </div>

                        {/* Doctor Info */}
                        <div className="flex-1">
                            <p className="text-lg font-semibold">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.speciality}</p>
                            <p className="text-sm font-medium mt-1">Address:</p>
                            <p className="text-sm text-gray-700">{item.address.line1}</p>
                            <p className="text-sm text-gray-700">{item.address.line2}</p>
                            <p className="text-sm mt-2 text-gray-600">
                                <span className="font-semibold">Date & Time:</span> 25, July, 2024 | 8:30 PM
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-2 w-full md:w-auto">
                            <button className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 text-sm w-full">
                                Pay here
                            </button>
                            <button className="px-4 py-2 border border-gray-300 text-gray-800 rounded text-sm hover:bg-gray-100 w-full">
                                Cancel appointment
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyAppointments
