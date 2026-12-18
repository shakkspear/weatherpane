const CL='M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 11.1 3.5 3.5 0 0 0 7 18z';
// One line icon per weather family. clear has a sun and a moon.
const PATHS={
 clear:['M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z M12 2.5v2 M12 19.5v2 M2.5 12h2 M19.5 12h2 M5.3 5.3l1.4 1.4 M17.3 17.3l1.4 1.4 M5.3 18.7l1.4-1.4 M17.3 6.7l1.4-1.4','M19.5 14.2A8 8 0 1 1 9.8 4.5a6.5 6.5 0 0 0 9.7 9.7z'],
 rain:'M7 14.5h10a3.8 3.8 0 0 0 .6-7.5A5.8 5.8 0 0 0 6.3 8 3.3 3.3 0 0 0 7 14.5z M8.5 17.5l-1 2.5 M12.5 17.5l-1 2.5 M16.5 17.5l-1 2.5',
 storm:'M7 14.5h10a3.8 3.8 0 0 0 .6-7.5A5.8 5.8 0 0 0 6.3 8 3.3 3.3 0 0 0 7 14.5z M12.5 13l-2 4h3l-2 4',
 fog:'M5 8h14 M3 12h18 M6 16h12 M9 20h6'
};
const cloud=PATHS.rain.split(' M')[0],flake='M12 2v20M3.4 7l17.2 10M3.4 17l17.2-10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l3-1-1-3M20 14l-3 1 1 3M4 14l3 1-1 3M20 10l-3-1 1-3';
const windPath='M3 9h11a3 3 0 1 0-3-3M2 13h17a2 2 0 1 0-2-2M5 17h8a2 2 0 1 1-2 2';
Object.assign(PATHS,{partly:CL+' M5 3v2M2 7h2M9 3L8 5',mostly:CL+' M4 9q2-6 9-4',over:CL,
 drizzle:cloud+' M8 18h.2M12 20h.2M16 18h.2',lightRain:cloud+' M10 18l-1 2M15 18l-1 2',
 heavyRain:PATHS.rain+' M5 17l-1 3M20 17l-1 3',freeze:PATHS.rain+' M6 22h12',sunRain:PATHS.rain+' M3 4l1 1M7 2v2',
 flurry:cloud+' M9 18v3m-1.5-1.5h3M16 18h.2',snow:flake,heavySnow:flake+' M3 3h.2M21 21h.2',
 blizzard:windPath+' M5 4v3M3.5 5.5h3',mix:cloud+' M8 17l-1 3M15 17v4m-2-2h4',hail:cloud+' M7 18h1v1H7zM12 20h1v1h-1zM17 18h1v1h-1z',sunSnow:flake+' M18 4h3M20 2v4',
 haze:'M7 11a5 5 0 0 1 10 0M3 12h18M6 16h12M9 20h6',smoke:'M7 21C1 13 13 11 7 4M12 19C6 11 18 10 12 2M17 21C11 13 23 11 17 4',dust:windPath+' M4 5h.2M8 20h.2',wind:windPath,hurricane:'M18 2C2 4 1 19 12 18a6 6 0 1 0 0-12C23 5 22 20 6 22M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0',hot:PATHS.clear[0]+' M12 10v4M10 12h4',cold:'M8 14V5a3 3 0 0 1 6 0v9a4.5 4.5 0 1 1-6 0M11 10v8M17 8h5M19.5 5.5v5'});
export const weatherIcon=(kind,night)=>kind==='clear'?PATHS.clear[+night]:PATHS[kind];
