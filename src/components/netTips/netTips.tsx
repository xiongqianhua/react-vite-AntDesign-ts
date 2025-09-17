import React, { useState,useEffect } from 'react';
import { Modal } from 'antd';

const NET: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  useEffect(()=>{
    window.addEventListener("offline", () => {
      setTimeout(()=>{
        setIsModalOpen(true)
      },1000)
      console.log("offline")
    });
    window.addEventListener('online', ()=>{
      setTimeout(()=>{
        setIsModalOpen(false)
      },1000)
    });
    
  },[])
  return (
    <>
      <Modal
        title="网络异常"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
      >
        <p>监测到您的网络异常，请先恢复网络，然后刷新页面重试～</p>
      </Modal>
    </>
  );
};

export default NET;