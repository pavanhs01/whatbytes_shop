/** Sample reviews per product. daysAgo is how long ago the review was posted. */
const r = (name, daysAgo, rating, comment) => ({ name, daysAgo, rating, comment });

export const reviewsByProduct = {
  1: [
    r('Aarav S.', 1, 5, "Very comfortable for daily 5 km runs. The mesh keeps my feet cool and the sole feels springy."),
    r('Meera K.', 16, 4, "Good cushioning and light. Sizing runs a little small, so I would order half a size up."),
    r('Rohan D.', 75, 4, "Holding up well after three months of regular use. Good value for the price."),
  ],
  2: [
    r('Priya N.', 3, 5, "Noise cancellation is really good on flights. Battery lasts easily through a long week."),
    r('Kiran M.', 21, 4, "Sound is clear and balanced. The band is a bit tight at first but loosens up."),
    r('Sneha R.', 130, 3, "Decent headphones, but the Bluetooth sometimes drops when I switch between devices."),
  ],
  3: [
    r('Vikram J.', 2, 5, "Plenty of room for a 15-inch laptop and a change of clothes. Zips feel sturdy."),
    r('Ananya P.', 9, 4, "Comfortable on the shoulders even when fully loaded. The fabric repels light rain well."),
    r('Arjun T.', 48, 4, "Good daypack. The straps could be padded a little more, but overall a solid buy."),
  ],
  4: [
    r('Divya L.', 1, 4, "Heart-rate readings match my chest strap closely. Battery lasts about four days."),
    r('Karthik G.', 14, 5, "The display is bright even in sunlight. Step and sleep tracking have been accurate."),
    r('Nisha B.', 60, 3, "Good features for the price, but the companion app could be more polished."),
  ],
  5: [
    r('Rahul V.', 5, 4, "Lenses are clear and the frame is light. Good for long drives in the afternoon sun."),
    r('Pooja H.', 28, 5, "Stylish and comfortable. Arrived well packed with a soft case."),
    r('Imran A.', 90, 4, "Solid build. The arms feel a little thin, but they have held up so far."),
  ],
  6: [
    r('Lakshmi S.', 4, 5, "Photos in daylight are sharp and the colours look natural. The flip screen is handy for vlogging."),
    r('Siddharth C.', 19, 4, "Zoom is useful for travel shots. Low-light performance is good but not outstanding."),
    r('Tanvi M.', 52, 5, "Easy to use for beginners and the 4K video is smooth. Battery could last longer."),
  ],
  7: [
    r('Ritu J.', 2, 4, "Soft, breathable cotton and the fit is relaxed without being baggy."),
    r('Deepak A.', 17, 4, "Good everyday tee. The collar has held its shape after several washes."),
    r('Swati L.', 45, 3, "Fine for the price. The colour is a little lighter than the photo."),
  ],
  8: [
    r('Aditya K.', 2, 5, "Excellent camera and the OLED screen is gorgeous. Charges from low to full quickly."),
    r('Farah Z.', 11, 4, "Smooth performance for everyday apps and games. Runs a little warm during long sessions."),
    r('Rajesh P.', 35, 5, "Great value at this price. The battery easily lasts a full day with heavy use."),
  ],
  9: [
    r('Kavya D.', 6, 5, "Three colour temperatures are a nice touch for reading and late-night work. The touch dimmer works well."),
    r('Manish T.', 23, 4, "Sturdy base and the arm holds its position. Brightness is plenty for a desk."),
    r('Ishita G.', 80, 4, "Simple to set up and looks clean on my desk. I would like a longer power cable."),
  ],
  10: [
    r('Sanjay B.', 8, 5, "Lovely glaze and a good size for a small bouquet. Feels well made."),
    r('Neha W.', 27, 4, "Looks nicer in person than in the photos. Slightly heavy but very stable."),
    r('Harsh S.', 110, 4, "A nice addition to the living room shelf. Arrived without any chips."),
  ],
  11: [
    r('Ritu J.', 3, 4, "Good denim weight and a relaxed fit. Sizing is true to size."),
    r('Deepak A.', 18, 5, "Looks great with jeans and t-shirts. The buttons feel secure."),
    r('Swati L.', 66, 3, "Nice jacket, but the colour faded a little after a few washes."),
  ],
  12: [
    r('Aarav S.', 12, 4, "Warm and soft without being itchy. Fits most head sizes comfortably."),
    r('Priya N.', 44, 5, "Great quality for the price. Keeps my ears warm on cold mornings."),
    r('Rohan D.', 101, 4, "Good beanie. The ribbing has held its shape after several washes."),
  ],
  13: [
    r('Meera K.', 7, 5, "Classic look and very comfortable for walking. The sole grips well."),
    r('Kiran M.', 25, 4, "Good quality canvas. They took a few days to feel fully broken in."),
    r('Sneha R.', 58, 5, "Matches almost everything in my wardrobe. I would buy another colour."),
  ],
  14: [
    r('Vikram J.', 4, 4, "Soft fleece inside and the hood fits well. Warm enough for autumn evenings."),
    r('Ananya P.', 31, 5, "Very cosy. The pocket is deep enough for my phone and keys."),
    r('Arjun T.', 85, 3, "Good hoodie, but the cuffs stretched after a few weeks."),
  ],
  15: [
    r('Divya L.', 2, 5, "Loud for its size and the bass is punchy. Survived a splash in the rain."),
    r('Karthik G.', 15, 4, "Battery lasts most of a day at moderate volume. Pairing is quick."),
    r('Nisha B.', 41, 4, "Great for picnics. The sound gets a little distorted at maximum volume."),
  ],
  16: [
    r('Rahul V.', 9, 5, "Raises my screen to a comfortable height and feels very sturdy. Folds flat for travel."),
    r('Pooja H.', 29, 4, "Good aluminium build. The rubber pads could be a little thicker."),
    r('Imran A.', 70, 4, "Improved my posture a lot at the desk."),
  ],
  17: [
    r('Lakshmi S.', 1, 4, "Very quiet clicks, which is great in the office. Comfortable for long sessions."),
    r('Siddharth C.', 12, 3, "Works well on most surfaces. The scroll wheel is a little stiff."),
    r('Tanvi M.', 37, 4, "Good battery life and a reliable connection. Good value."),
  ],
  18: [
    r('Aditya K.', 5, 4, "Charged my phone twice on one trip. Compact enough for a pocket."),
    r('Farah Z.', 22, 5, "USB-C fast charging works well and the indicator lights are helpful."),
    r('Rajesh P.', 64, 4, "Solid power bank, though it takes a while to recharge itself."),
  ],
  19: [
    r('Kavya D.', 10, 5, "Sturdy mugs with a good shape for a large cup of coffee. Dishwasher safe as promised."),
    r('Manish T.', 33, 4, "Nice colours and they stack well in the cupboard."),
    r('Ishita G.', 95, 4, "Good set for the price. The handles are comfortable to hold."),
  ],
  20: [
    r('Sanjay B.', 6, 5, "Really soft and warm. Looks lovely on the sofa."),
    r('Neha W.', 20, 4, "Lightweight enough for summer evenings yet cosy. The fringe is neat."),
    r('Harsh S.', 49, 5, "Great gift. The knit is even and it washes well."),
  ],
  21: [
    r('Ritu J.', 3, 4, "Silent movement, which is exactly what I wanted for the bedroom."),
    r('Deepak A.', 26, 3, "Clean design, but the hands are a little thin to read from far away."),
    r('Swati L.', 78, 4, "Simple and elegant. Hangs easily with the included hardware."),
  ],
  22: [
    r('Vikram J.', 2, 4, "The matte finish looks good and the drainage hole works well."),
    r('Ananya P.', 17, 4, "Good size for a small succulent. The saucer is a nice touch."),
    r('Arjun T.', 56, 3, "Fine pot. The glaze is a bit uneven in places."),
  ],
  23: [
    r('Divya L.', 8, 5, "Very sharp out of the box and the block looks great on the counter."),
    r('Karthik G.', 30, 5, "Excellent balance and the handles feel secure. Good quality steel."),
    r('Nisha B.', 100, 4, "Great set. The paring knife is a little small, but everything else is excellent."),
  ],
  24: [
    r('Rahul V.', 4, 4, "Lovely sandalwood scent that is not overpowering. Burns evenly."),
    r('Pooja H.', 24, 5, "Long burn time as advertised. Nice gift packaging."),
    r('Imran A.', 65, 4, "Good candle. The wick needed a trim after the first use."),
  ],
  25: [
    r('Lakshmi S.', 13, 5, "Good leather and neat stitching. Fits cards snugly."),
    r('Siddharth C.', 39, 4, "Slim enough for a front pocket. The note pocket is handy."),
    r('Tanvi M.', 88, 4, "Nice wallet for the price. The leather will soften with use."),
  ],
  26: [
    r('Aditya K.', 3, 4, "Soft and breathable. The heels are reinforced nicely."),
    r('Farah Z.', 19, 4, "Good everyday socks that keep their shape after washing."),
    r('Rajesh P.', 47, 3, "Comfortable, but they lose some elasticity after a few months."),
  ],
  27: [
    r('Kavya D.', 1, 5, "Clear call quality and the case charges quickly. Comfortable for long listening."),
    r('Manish T.', 14, 4, "The touch controls take a little getting used to. Sound is good for the price."),
    r('Ishita G.', 36, 4, "Solid earbuds. The connection stays stable when I walk around the house."),
  ],
  28: [
    r('Sanjay B.', 11, 5, "Satisfying key feel and the backlight looks great in a dark room."),
    r('Neha W.', 34, 4, "Good build quality. The wrist rest is comfortable for long sessions."),
    r('Harsh S.', 72, 3, "Works well, but the software for custom lighting is a bit clunky."),
  ],
  29: [
    r('Ritu J.', 5, 5, "Good grip even when I sweat. The thickness is comfortable for floor work."),
    r('Deepak A.', 21, 4, "Lightweight and easy to roll. The carry strap is useful."),
    r('Swati L.', 59, 4, "Solid mat for home practice. It had a slight smell at first that faded."),
  ],
  30: [
    r('Vikram J.', 2, 5, "Keeps water cold through a full day at the office. Leak-proof lid."),
    r('Ananya P.', 16, 4, "Sturdy steel and easy to clean. A bit heavy when full."),
    r('Arjun T.', 42, 4, "Good bottle. The mouthpiece could be a little wider."),
  ],
};

/** Average of the review ratings, rounded to the nearest half star. Returns 0 when there are no reviews. */
export function averageRating(reviews = []) {
  if (reviews.length === 0) return 0;
  const mean = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  return Math.round(mean * 2) / 2;
}

/** Human-friendly age of a review, e.g. "Today", "3 days ago", "1 week ago", "2 months ago". */
export function timeAgo(daysAgo) {
  if (daysAgo <= 0) return 'Today';
  if (daysAgo === 1) return '1 day ago';
  if (daysAgo < 7) return `${daysAgo} days ago`;
  if (daysAgo < 30) {
    const weeks = Math.floor(daysAgo / 7);
    return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
  }
  if (daysAgo < 365) {
    const months = Math.floor(daysAgo / 30);
    return months === 1 ? '1 month ago' : `${months} months ago`;
  }
  const years = Math.floor(daysAgo / 365);
  return years === 1 ? '1 year ago' : `${years} years ago`;
}
