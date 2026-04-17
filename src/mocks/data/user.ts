import type { User } from '@/types/user';

const lastNames = ['张', '李', '王', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗', '梁', '宋', '郑', '谢', '韩'];
const givenNames = ['伟', '芳', '娜', '敏', '静', '强', '磊', '洋', '勇', '艳', '杰', '丽', '军', '超', '秀英', '明', '华', '飞', '平', '刚', '霞', '桂英', '文', '云', '建华'];
const domains = ['qq.com', '163.com', 'gmail.com', 'outlook.com', 'company.com'];
const departments = ['技术部', '产品部', '市场部', '运营部', '人事部', '财务部'];

function randomPhone(): string {
  const prefixes = ['138', '139', '136', '158', '159', '188', '189', '135', '186', '177'];
  return prefixes[Math.floor(Math.random() * prefixes.length)] + String(Math.floor(Math.random() * 100000000)).padStart(8, '0');
}

export const mockUsers: User[] = lastNames.map((lastName, index) => {
  const givenName = givenNames[index % givenNames.length];
  const name = `${lastName}${givenName}`;
  const username = `user${String(index + 1).padStart(3, '0')}`;
  const phone = randomPhone();
  const email = `${username}@${domains[index % domains.length]}`;
  const month = String((index % 12) + 1).padStart(2, '0');
  const day = String((index % 28) + 1).padStart(2, '0');
  const leaderIndex = index > 0 ? (index - 1) % Math.max(index, 1) : null;
  const leaderId = leaderIndex !== null ? leaderIndex + 1 : null;
  const leaderName = leaderIndex !== null ? `${lastNames[leaderIndex]}${givenNames[leaderIndex % givenNames.length]}` : '';
  return {
    id: index + 1,
    username,
    name,
    phone,
    email,
    status: index % 5 !== 0,
    leaderId,
    leaderName,
    department: departments[index % departments.length],
    createdAt: `2024-${month}-${day}`,
  };
});
