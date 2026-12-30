'use client'
import React, { useState } from 'react';

interface StudentInfo {
  hoTen: string;
  maSinhVien: string;
  dienThoai: string;
  lop: string;
  he: string;
  loaiHinh: string;
}

interface MonHoc {
  maMonHoc: string;
  tenMonHoc: string;
  hinhThucDK: number;
  phaiDong: number;
  daDong: number;
  canTru: number;
  mienGiam: number;
  conNo: number;
  ngayDong?: string;
  hinhThucThanhToan?: string;
  noiDungThu?: string;
}

interface HocKy {
  tenHocKy: string;
  namHoc: string;
  monHoc: MonHoc[];
  tongHocPhi?: number;
  hinhThucThanhToan: number,
  phaiDong:number,
  daDong:number,
  canTru:number,
  mienGiam:number,
  conNo:number,
  ngayDong:string
}

interface TaiChinhSVProps {
  studentInfo?: StudentInfo;
  hocKyList?: HocKy[];
}

const TaiChinhSV: React.FC<TaiChinhSVProps> = ({
  studentInfo = {
    hoTen: "Nguyễn Văn Minh",
    maSinhVien: "11241087",
    dienThoai: "0337458932",
    lop: "66A.TKKT",
    he: "Đại học",
    loaiHinh: "Chính quy"
  },
  hocKyList = []
}) => {
  const [expandedSemesters, setExpandedSemesters] = useState<Set<string>>(new Set(['2024-2025-HK02']));

  const toggleSemester = (key: string) => {
    const newExpanded = new Set(expandedSemesters);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedSemesters(newExpanded);
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('vi-VN');
  };

  const getSemesterKey = (hocKy: HocKy) => `${hocKy.namHoc}-${hocKy.tenHocKy}`;

  const calculateTotalFee = (hocKy: HocKy) => {
    return hocKy.monHoc.reduce((total, mon) => total + mon.phaiDong, 0);
  };

  return (
    <div className="max-w-7xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200">
        <div className="p-6">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-semibold text-blue-700">
              Tài chính sinh viên
            </h1>
          </div>
        </div>
      </div>

      {/* Student Info Section */}
      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="flex">
                <span className="text-gray-600 w-32">Họ và tên:</span>
                <span className="text-gray-800 font-medium">{studentInfo.hoTen}</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 w-32">Điện thoại:</span>
                <span className="text-gray-800">{studentInfo.dienThoai}</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 w-32">Hệ:</span>
                <span className="text-gray-800">{studentInfo.he}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex">
                <span className="text-gray-600 w-32">Mã sinh viên:</span>
                <span className="text-gray-800">{studentInfo.maSinhVien}</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 w-32">Lớp:</span>
                <span className="text-gray-800">{studentInfo.lop}</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 w-32">Loại hình:</span>
                <span className="text-gray-800">{studentInfo.loaiHinh}</span>
              </div>
            </div>
          </div>

          {/* Payment Status Button */}
          <div className="mt-6">
            {/* <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Thanh toán trực tuyến
            </button> */}
          </div>
        </div>

        {/* Fee Summary */}
        

        {/* Fee Table */}
        <div className='overflow-x-auto'>

        <table className="bg-white rounded-lg shadow-sm border border-gray-200 w-full">
          {/* Table Header */}
          <thead className="bg-blue-600 text-white">
              <tr>
              <th className="">Mã phí - Tên phí</th>
              <th className="text-center">Hình thức ĐK</th>
              <th className="text-center">Phải đóng</th>
              <th className="text-center">Đã đóng</th>
              <th className="text-center">Căn trừ</th>
              <th className="text-center">Miễn giảm</th>
              <th className="text-center">Còn nợ</th>
              <th className="text-center">Ngày đóng</th>
              <th className="text-center">Hình thức thanh toán</th>
              <th className="text-center">Nội dung thu</th>
              </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100">
          <tr className="bg-orange-100 rounded-lg p-4 text-center ">
          
          <td className=" text-orange-800 font-semibold p-2">
            Tổng học phí
          </td>
          
          <td className="text-red-600 font-bold p-2"></td>
          <td className="text-red-600 font-bold p-2">
            {formatCurrency(87620550)}
          </td>
          <td className="text-red-600 font-bold p-2">
            {formatCurrency(87620550)}
          </td>
          <td className="text-red-600 font-bold p-2">0</td>
          <td className="text-red-600 font-bold p-2">0</td>
          <td className="text-red-600 font-bold p-2">0</td>
          <td className="text-red-600 font-bold p-2"></td>
          <td className="text-red-600 font-bold p-2"></td>
          <td className="text-red-600 font-bold p-2"></td>
      </tr>
            {hocKyList.map((hocKy) => {
              const semesterKey = getSemesterKey(hocKy);
              const isExpanded = expandedSemesters.has(semesterKey);
              const totalFee = hocKy.tongHocPhi || calculateTotalFee(hocKy);

              return (
                < >
                  {/* Semester Header */}
                  <tr className="bg-cyan-100 border-b border-cyan-200">
                      <td colSpan={10} className='p-2 font-bold'>
                        Năm học: {hocKy.namHoc} - Học kỳ: {hocKy.tenHocKy}
                      </td>
                  </tr>

                  {/* Subject Rows */}
                  {isExpanded && hocKy.monHoc.map((mon, index) => (
                    <tr key={`${semesterKey}-${index}`} className="hover:bg-gray-50">
                      
                        <td className="col-span-3 text-gray-800 p-2">
                          {mon.tenMonHoc}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                         
                         </td>
                      
                        <td className="text-center text-gray-700 p-2">
                          {mon.phaiDong > 0 ? formatCurrency(mon.phaiDong) : '0'}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                          {mon.daDong > 0 ? formatCurrency(mon.daDong) : '0'}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                          {mon.canTru > 0 ? formatCurrency(mon.canTru) : '0'}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                          {mon.mienGiam > 0 ? formatCurrency(mon.mienGiam) : '0'}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                          {mon.conNo > 0 ? formatCurrency(mon.conNo) : '0'}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                          {mon.ngayDong || ''}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                          {mon.hinhThucThanhToan || ''}
                        </td>
                        <td className="text-center text-gray-700 p-2">
                          {mon.noiDungThu || ''}
                        </td>
                      
                    </tr>
                  ))}

                  {/* Semester Total */}
                  <tr key={`${semesterKey}`}  className="bg-yellow-100 border-b border-yellow-200">
                   
                      <td className="font-semibold text-blue-600 p-2">
                        Tổng học phí: {hocKy.namHoc} - {hocKy.tenHocKy}
                      </td>
                      <td className="text-center font-bold text-blue-600 p-2">
                       
                       </td>
                     
                      <td className="text-center font-bold text-blue-600 p-2">
                        {formatCurrency(hocKy.phaiDong)}
                      </td> 
                      <td className="text-center font-bold text-blue-600 p-2">
                        {formatCurrency(hocKy.daDong)}
                      </td> 
                      <td className="text-center font-bold text-blue-600 p-2">
                        {formatCurrency(hocKy.canTru)}
                      </td>
                      <td className="text-center font-bold text-blue-600 p-2">
                        {formatCurrency(hocKy.mienGiam)}
                      </td>
                      <td className="text-center font-bold text-blue-600 p-2">
                        {formatCurrency(hocKy.conNo)}
                      </td>
                      <td className="text-center font-bold text-blue-600 p-2">
                        {hocKy.ngayDong}
                      </td>
                      <td className="text-center font-bold text-blue-600 p-2">
                       
                      </td>
                      <td className="text-center font-bold text-blue-600 p-2">
                       
                       </td>
                     
                  </tr>
                </>
              );
            })}
          </tbody>
        </table>
        </div>

       
      </div>

      {/* Settings Button (Fixed Position) */}
      <div className="fixed bottom-6 right-6">
        <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center group">
          <svg className="w-6 h-6 transform group-hover:rotate-90 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaiChinhSV;
