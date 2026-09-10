
export const data = {
  font:"FontArmDecorative",
  open: ["Դուք ստացել եք", "հրավիրատոմս", "Բացել"],
  program: [
    {
      time: "10:00",
      title: "Փեսայի տուն",
      loc:"/loc1.png",
      address: "",
    },
    {
      time: "12:00",
      title: "Հարսի տուն",
      loc:"/loc2.png",
      address: "",
    },
    {
      time: "14:00",
      title: "Պսակադրություն",
      sub:"Գեղարդի վանք",
      loc:"/loc3.png",
      address: "",
    },
    {
      time: "17:30",
      title: "Հարսանյաց սրահ",
      sub:"Նոր Դվին",
      loc:"/loc5.png",
      address: "",
    },
  ],

  dateTimeBox: new Date("2026-10-11T10:30:00"),

  txt1Title: "Սիրելինե՛րս",
  txt1: "Այսօրվանից սկսվում է մեր ընտանիքի պատմությունը։\n\nՍիրով հրավիրում ենք ձեզ մեզ հետ կիսելու մեր կյանքի այս լուսավոր ու կարևոր օրը։",
  names: "Վահան և Անի",
  day: "11/10/2026",
  calendar: [11, 10, 2026],
  txt3: "Մասնակցության մասին Խնդրում ենք\n տեղեկացնել մինչև\nՍեպտեմբերի 15-ը",
  txt4: "Սիրով կսպասեմ բոլորիդ",
  vazox1: 'Save The Date Save The Date Save The Date Save The Date Save The Date Save The Date Save The Date Save The Date Save The Date Save The Date ',
  days: ['Հոկտեմբեր', '10', '11', '12'],
  dress: ["Գունային երանգներ", "Շատ շնորհակալ կլինենք, եթե Ձեր հագուստով աջակցեք մեր հարսանիքի ընտրված ոճին և գունային երանգներին։"],

}

export const anim: any = {
  initial: { opacity: 0, y: 40 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeIn",
    },
  },
  viewport: { once: true },
};

export const rsvp = ''
