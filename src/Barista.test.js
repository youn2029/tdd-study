import {describe, it, expect} from 'vitest';
import Barista from './Barista.js';

// '아아 하나 주세요' => 주문지 => 재료준비 => 아아
// 손님 => 카운터 => 주문현황 => 총괄매니저(커피메니저, 우유메니저) => 손님

describe('Cafe', () => {
    describe('카운터', () => {
        it('에스프레소를 주문하면 주문목록에 에스프레소가 추가된다.', () => {
            const 주문 = '에스프레소';
            const 주문목록 = Barista.주문받기(주문);

            expect(주문목록).toEqual([주문])
        })

        it('받은 주문목록을 총괄매니저에게 전달하면 주문한 음료가 나온다', async () => {
            const 주문 = '에스프레소';
            Barista.주문받기(주문);
            const 확인 = await Barista.주문전달하기();

            expect(확인).toBe(주문);
        });
    })

    describe('커피매니저', () => {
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
    })

    describe('총괄매니저', () => {

        it('샷 1잔을 에스프레소 잔에 옮기면, 에스프레소 한잔이 나온다.', () => {
            const 원두 = true;
            const 투샷 = Barista.커피내리기(원두);
            const 샷 = Barista.샷버리기(투샷);
            const 에스프레소 = Barista.메뉴만들기({샷});

            expect(에스프레소).toBe('에스프레소');
        })

        it('샷 2개와 뜨거운 물 300ml을 머그잔에 옮기면 뜨아 1잔이 나온다', () => {
            const 원두 = true;
            const 샷 = Barista.커피내리기(원두);
            const 물 = 300;
            const 뜨아 = Barista.메뉴만들기({샷, 물});

            expect(뜨아).toBe('아메리카노');
        })

        it('샷 2개와 찬물 200ml와 얼음 150g을 유리잔에 옮기면 아아 1잔이 나온다', () => {
            const 원두 = true;
            const 샷 = Barista.커피내리기(원두);
            const 물 = 200;
            const 얼음 = 150;
            const 아아 = Barista.메뉴만들기({샷, 물, 얼음});

            expect(아아).toBe('아이스 아메리카노');
        })

        it('샷 2개와 스팀우유 225ml, 우유거품 25ml를 머그잔에 옮기면 카페라떼 1잔이 나온다', () => {
            const 원두 = true;
            const 샷 = Barista.커피내리기(원두);

            const 우유 = 250;
            const 우유거품비율 = 10;
            const {스팀우유, 우유거품} = Barista.우유스팀하기(우유, 우유거품비율);

            const 카페라떼 = Barista.메뉴만들기({샷, 스팀우유, 우유거품});

            expect(카페라떼).toBe('카페라떼');
        })

        it('샷 2개와 얼음 150g, 우유 200ml를 유리잔에 옮기면 아이스 카페라떼 1잔이 나온다', () => {
            const 원두 = true;
            const 샷 = Barista.커피내리기(원두);
            const 얼음 = 150;
            const 우유 = 200;

            const 아이스카페라떼 = Barista.메뉴만들기({샷, 얼음, 우유});

            expect(아이스카페라떼).toBe('아이스 카페라떼');
        })

        it('샷 2개와 스팀우유 150ml, 우유거품 100ml를 머그잔에 옮기면 카푸치노 1잔이 나온다', () => {
            const 원두 = true;
            const 샷 = Barista.커피내리기(원두);

            const 우유 = 250;
            const 우유거품비율 = 40;
            const {스팀우유, 우유거품} = Barista.우유스팀하기(우유, 우유거품비율);

            const 카푸치노 = Barista.메뉴만들기({샷, 스팀우유, 우유거품});

            expect(카푸치노).toBe('카푸치노');
        })

        it('샷 2개와 얼음 150g, 우유 150ml, 콜드폼 100ml를 유리잔에 옮기면 아이스 카푸치노 1잔이 나온다', () => {
            const 원두 = true;
            const 샷 = Barista.커피내리기(원두);
            const 얼음 = 150;
            const 우유 = 150;
            const 콜드폼우유 = 100;
            const 콜드폼 = Barista.쉣킷쉣킷(콜드폼우유);

            const 아이스카푸치노 = Barista.메뉴만들기({샷, 얼음, 우유, 콜드폼});

            expect(아이스카푸치노).toBe('아이스 카푸치노');
        })

        it('얼음 150g, 물 150ml, 아이스티원액 100ml를 유리잔에 옮기면 아이스티 1잔이 나온다.', () => {
            const 얼음 = 150;
            const 물 = 150;
            const 아이스티원액 = 100;

            const 아이스티 = Barista.메뉴만들기({얼음, 물, 아이스티원액});

            expect(아이스티).toBe('아이스티');
        })

        it('얼음 150g, 물 150ml, 아이스티원액 100ml, 샷 1개를 유리잔에 옮기면 아샷추 1잔이 나온다.', () => {
            const 얼음 = 150;
            const 물 = 150;
            const 아이스티원액 = 100;

            const 원두 = true;
            const 투샷 = Barista.커피내리기(원두);
            const 샷 = Barista.샷버리기(투샷);

            const 아샷추 = Barista.메뉴만들기({얼음, 물, 아이스티원액, 샷});

            expect(아샷추).toBe('아샷추');
        })
    })

    describe('우유매니저', () => {
        it('우유를 스팀하면 전달한 비율의 우유거품과 나머지 비율의 스팀 우유가 나온다.', () => {
            const 우유 = 250;
            const 우유거품비율 = 10;
            const {스팀우유, 우유거품} = Barista.우유스팀하기(우유, 우유거품비율);

            expect(스팀우유).toBe(225);
            expect(우유거품).toBe(25);
        })

        it('우유를 스팀할 때 우유거품 비율이 100을 초과하면 스팀우유만 만들어진다.', () => {
            const 우유 = 250;
            const 우유거품비율 = 250;
            const {스팀우유, 우유거품} = Barista.우유스팀하기(우유, 우유거품비율);

            expect(스팀우유).toBe(250);
            expect(우유거품).toBe(0);
        })

        it('우유를 스팀할 때 우유거품 비율이 0 이하면 스팀우유만 만들어진다.', () => {
            const 우유 = 250;
            const 우유거품비율 = -1;
            const {스팀우유, 우유거품} = Barista.우유스팀하기(우유, 우유거품비율);

            expect(스팀우유).toBe(250);
            expect(우유거품).toBe(0);
        })

        it('우유 100ml를 쉣킷쉣킷하면 콜드폼 100ml가 만들어진다.', () => {
            const 우유 = 100;
            const 콜드폼 = Barista.쉣킷쉣킷(우유);

            expect(콜드폼).toBe(100);
        })
    })
});
