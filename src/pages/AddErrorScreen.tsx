import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddErrorScreen: React.FC = () => {
  const navigate = useNavigate();
  const [errorContent, setErrorContent] = useState('');

  const handleBack = () => {
    navigate('/');
  };

  const handleSave = () => {
    if (!errorContent.trim()) {
      alert('请输入错题内容');
      return;
    }
    
    // In a real app, this would save to backend
    alert('错题保存成功！');
    navigate('/');
  };

  const handleUploadImage = () => {
    // In a real app, this would handle image upload
    alert('图片上传功能开发中...');
  };

  return (
    <div 
      className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex flex-col justify-between w-[390px] min-h-[844px]" 
      style={{backgroundColor: 'rgba(240, 249, 255, 1)', lineHeight: '1.4'}}
    >
      {/* Status Bar */}
      <div>
        <div 
          className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-normal"
          style={{backgroundColor: 'rgba(240, 249, 255, 1)', color: 'rgba(15, 23, 42, 1)'}}
        >
          <div className="time">9:41</div>
          <div className="text-xs flex gap-x-1.5">
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header */}
        <header 
          className="flex justify-between items-center h-14 pr-4 pl-4"
          style={{backgroundColor: 'rgba(240, 249, 255, 1)'}}
        >
          <div className="flex items-center">
            <button 
              className="flex justify-center items-center w-10 h-10 rounded-full"
              onClick={handleBack}
            >
              <div className="flex justify-center items-center w-5 h-5">
                <i className="fas fa-arrow-left" style={{color: 'rgba(15, 23, 42, 1)'}}></i>
              </div>
            </button>
          </div>
          <div 
            className="text-[20px] font-medium"
            style={{color: 'rgba(15, 23, 42, 1)'}}
          >
            添加新错题
          </div>
          <div className="w-10"></div>
        </header>

        {/* Main Content */}
        <main className="mt-6 pr-6 pl-6">
          <div className="mb-6">
            <label 
              className="block mb-2 text-[14px] font-medium"
              style={{color: 'rgba(15, 23, 42, 1)'}}
            >
              错题内容
            </label>
            <textarea 
              className="w-full h-[200px] pt-4 pr-4 pb-4 pl-4 rounded-[12px] text-[14px] border-none outline-none resize-none"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 1)', 
                color: 'rgba(15, 23, 42, 1)'
              }}
              placeholder="输入或粘贴错题内容..."
              value={errorContent}
              onChange={(e) => setErrorContent(e.target.value)}
            />
          </div>
          
          <div className="mb-8">
            <button 
              className="flex justify-center items-center gap-3 w-full pt-4 pr-4 pb-4 pl-4 rounded-[12px]"
              style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}
              onClick={handleUploadImage}
            >
              <div className="flex justify-center items-center w-6 h-6">
                <i className="fas fa-camera-alt" style={{color: 'rgba(45, 212, 191, 1)'}}></i>
              </div>
              <span 
                className="text-[14px] font-medium"
                style={{color: 'rgba(15, 23, 42, 1)'}}
              >
                上传错题图片
              </span>
            </button>
          </div>
        </main>
      </div>

      {/* Bottom Button */}
      <div className="flex flex-col mt-6">
        <div className="flex flex-col gap-3 pr-6 pb-6 pl-6" style={{zIndex: 10}}>
          <button 
            className="pt-4 pb-4 rounded-full text-[14px] font-medium"
            style={{
              backgroundColor: 'rgba(45, 212, 191, 1)', 
              color: 'rgba(255, 255, 255, 1)'
            }}
            onClick={handleSave}
          >
            保存错题
          </button>
        </div>
        
        {/* Home Indicator */}
        <div className="flex justify-center items-center h-[34px]">
          <div 
            className="w-[134px] h-[5px] rounded-full"
            style={{backgroundColor: 'rgba(100, 116, 139, 1)'}}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default AddErrorScreen;