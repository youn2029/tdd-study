const Barista = {
    커피내리기: (원두) => {
        if (!원두) return 0;
        return 2;
    },
    샷버리기: (샷) => {
        if (샷 <= 1) return 샷;
        return 샷 - 1;
    },
    메뉴만들기: (샷, 물, 얼음) => {
        if (샷 === 1 && !물) return '에스프레소';
        if (샷 === 2 && 물 === 300) return '아메리카노';
        if (샷 === 2 && 물 === 200 && 얼음 === 150) return '아이스 아메리카노';
    },
};

export default Barista;
