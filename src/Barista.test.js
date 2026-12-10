import {describe, it, expect} from 'vitest';
import Barista from './Barista.js';

describe('Barista', () => {
    it('커피를 내리면 샷 2개가 나온다.', () => {
        const 원두 = true;
        const 샷 = Barista.커피내리기(원두);

        expect(샷).toBe(2);
    })

    it('원두가 없으면 샷이 추출되지 않는다.', () => {
        const 원두 = false;
        const 샷 = Barista.커피내리기(원두);

        expect(샷).toBe(0);
    })

    it('샷을 버렸을 때, 샷 한개만 남는다.', () => {
        const 원두 = true;
        const 샷 = Barista.커피내리기(원두);
        const 남은샷 = Barista.샷버리기(샷);

        expect(남은샷).toBe(1);
    })

    it('샷이 하나일 때는 버리지 않는다.', () => {
        const 원두 = true;
        const 샷 = Barista.커피내리기(원두);
        const 원샷 = Barista.샷버리기(샷);
        const 최종샷 = Barista.샷버리기(원샷);

        expect(최종샷).toBe(1);
    })

    it('샷 1잔을 에스프레소 잔에 옮기면, 에스프레소 한잔이 나온다.', () => {
        const 원두 = true;
        const 샷 = Barista.커피내리기(원두);
        const 원샷 = Barista.샷버리기(샷);
        const 에스프레소 = Barista.메뉴만들기(원샷);

        expect(에스프레소).toBe('에스프레소');
    })

    it('샷 2개와 뜨거운 물 300ml을 머그잔에 옮기면 뜨아 1잔이 나온다', () => {
        const 원두 = true;
        const 샷 = Barista.커피내리기(원두);
        const 물 = 300;
        const 뜨아 = Barista.메뉴만들기(샷, 물);

        expect(뜨아).toBe('아메리카노');
    })

    it('샷 2개와 찬물 200ml와 얼음 150g을 유리잔에 옮기면 아아 1잔이 나온다', () => {
        const 원두 = true;
        const 샷 = Barista.커피내리기(원두);
        const 물 = 200;
        const 얼음 = 150;
        const 아아 = Barista.메뉴만들기(샷, 물, 얼음);

        expect(아아).toBe('아이스 아메리카노');
    })
});
