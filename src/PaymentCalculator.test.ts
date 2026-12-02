import { describe, it, expect } from 'vitest';
// 이 파일은 아직 없습니다. 테스트가 빨간불이 되는 것부터가 1주차 시작입니다.
import { PaymentCalculator } from './PaymentCalculator';

describe('PaymentCalculator', () => {
  it('시술이 없으면 결제 금액은 0원이다', () => {
    const calculator = new PaymentCalculator();
    expect(calculator.total([])).toBe(0);
  });

  // 세션에서 요구사항을 듣고, 테스트 목록을 여기에 직접 적어 보세요
  // 예시: it.todo로 적어 두면 테스트 결과에 "todo"로 표시되고, 하나씩 진짜 테스트로 바꿔 갑니다
  it.todo('시술이 1개면 그 시술 가격이 결제 금액이다');
});
