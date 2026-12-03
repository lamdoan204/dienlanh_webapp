import type { ActiveTab } from './types';

export interface PublicPage {
  heading: string;
  description: string;
}

export const SITE_NAME = 'Điện lạnh Công Thương';

export const PUBLIC_PAGES: Partial<Record<ActiveTab, PublicPage>> = {
  home: {
    heading: 'Sửa chữa, vệ sinh và bảo trì máy lạnh tận nhà',
    description: 'Điện lạnh Công Thương cung cấp dịch vụ vệ sinh, sửa chữa, nạp gas, lắp đặt và bảo trì máy lạnh tận nhà tại TP. Hồ Chí Minh. Hotline/Zalo 0352572821.',
  },
  pricing: {
    heading: 'Bảng giá dịch vụ kỹ thuật điện lạnh',
    description: 'Tra cứu bảng giá sửa chữa, vệ sinh, bảo trì và lắp đặt thiết bị điện lạnh theo từng hạng mục. Chọn dịch vụ để đặt lịch kỹ thuật viên.',
  },
  supplies: {
    heading: 'Bảng giá vật tư và linh kiện điện lạnh',
    description: 'Tra cứu bảng giá vật tư thi công và linh kiện thay thế cho các thiết bị điện lạnh của Điện lạnh Công Thương.',
  },
  articles: {
    heading: 'Góc kiến thức điện lạnh',
    description: 'Kinh nghiệm vệ sinh, bảo dưỡng và sử dụng tiết kiệm điện cho máy lạnh, máy giặt và tủ lạnh.',
  },
  booking: {
    heading: 'Đặt lịch dịch vụ kỹ thuật điện lạnh',
    description: 'Chọn dịch vụ, số lượng thiết bị, ngày và khung giờ hẹn. Kỹ thuật viên kiểm tra tận nơi và báo giá trước khi làm.',
  },
  purchasing: {
    heading: 'Thu mua tủ lạnh, máy giặt và máy lạnh cũ',
    description: 'Đặt lịch thẩm định thiết bị cũ tận nhà tại TP. Hồ Chí Minh. Điện lạnh Công Thương tháo dỡ, vận chuyển và thanh toán khi thu mua.',
  },
};

export const PRIVATE_PAGE_TITLES: Partial<Record<ActiveTab, string>> = {
  auth: 'Đăng nhập',
  account: 'Tài khoản',
  history: 'Lịch sử đặt lịch',
  onboarding: 'Hoàn tất hồ sơ',
  admin: 'Quản trị',
};

export const NOT_FOUND_TITLE = 'Không tìm thấy trang';
