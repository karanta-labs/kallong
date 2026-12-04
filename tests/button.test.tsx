import { Button } from '@/components';
import { render, screen, userEvent } from './test-utils';

describe('Button', () => {
  it('children을 렌더링한다', () => {
    render(<Button>저장</Button>);
    expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument();
  });

  it('클릭 시 onClick이 호출된다', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>저장</Button>);
    await userEvent.click(screen.getByRole('button', { name: '저장' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('loading이면 비활성화된다', () => {
    render(<Button loading>저장</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
