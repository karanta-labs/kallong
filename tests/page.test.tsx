import Home from '@/app/[locale]/page';
import ko from '@/messages/ko.json';
import { renderWithProviders, screen } from './test-utils';

test('홈 페이지에 시작 버튼 2개가 렌더링된다', () => {
  renderWithProviders(<Home />);
  expect(
    screen.getAllByRole('button', { name: ko.Home.startButton })
  ).toHaveLength(2);
});
