/**
 * Returns a random affiliate link.
 *
 * @returns {string} The affiliate link.
 */
export const getAffiliate = () => {
  const links = [

    {
      title: "Simple Analytics", url: "https://www.simpleanalytics.com/?referral=soyab",
    },
    {
      title: "Fathom Analytics", url: "https://usefathom.com/ref/DKBOJB",
    },
    {
      title: "Piepdream", url: "http://pipedream.com/?via=soyab",
    },
    {
      title: "ShipFast", url: "https://shipfa.st/?via=soyab",
    },
    {
      title: "Rewardful", url: "https://www.rewardful.com/?via=soyab",
    },
    {
      title: "Screen Studio", url: "https://screenstudio.lemonsqueezy.com?aff=m7pRK",
    },
    {
      title: "DaisyUI", url: "https://daisyui.com/store/?aff=m7pRK",
    },
    {
      title: "ByeDispute", url: "https://byedispute.com?via=soyab",
    },
  ];
  return links[Math.floor(Math.random() * links.length)];
};
