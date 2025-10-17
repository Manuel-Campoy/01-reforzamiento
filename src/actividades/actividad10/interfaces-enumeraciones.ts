import { heroes, type Hero, Owner } from './heroes.data.ts';

export const getHeroByID = (id: number): Hero | undefined => {
    return heroes.find(hero => hero.id === id);
};

export const getHeroByOnwer = (onwer: Owner): Hero | undefined => {
    return heroes.find(hero => hero.owner === onwer);
};
