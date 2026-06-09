import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('customer app', () => {
  it('matches the Figma menu structure and adds a dish', async () => {
    render(<App />);

    expect(screen.getByPlaceholderText('搜索菜品')).toBeInTheDocument();
    expect(screen.getByText('今日套餐')).toBeInTheDocument();
    expect(screen.getByText('单点菜单')).toBeInTheDocument();
    expect(screen.getByText('今日午餐套餐A')).toBeInTheDocument();
    expect(screen.getAllByText('香菇滑鸡').length).toBeGreaterThan(0);

    await userEvent.click(screen.getByRole('button', { name: '晚餐' }));
    expect(screen.getByText('今日晚餐套餐A')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '鱼类' }));
    expect(screen.getAllByText('清蒸鲈鱼').length).toBeGreaterThan(0);

    await userEvent.click(screen.getByLabelText('添加 清蒸鲈鱼'));

    expect(screen.getByText('1 件')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '订单' }));
    expect(screen.getByText('我的订单')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '我的' }));
    expect(screen.getByText('美华住家饭会员')).toBeInTheDocument();
  });
});
