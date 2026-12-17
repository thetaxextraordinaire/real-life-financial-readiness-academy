/* Story lessons inserted before each chapter's questions. Chapter 01 already has its own. */
(function () {
"use strict";
const R = window.RLRA;
function sc(day, story, label, clue, say, motif) {
  return { day: day, story: story, label: label, clue: clue, say: say, motif: motif };
}
function install(lib, motif, map) {
  const chapters = R[lib] && R[lib].chapters;
  if (!chapters) return 0;
  let n = 0;
  Object.keys(map).forEach(function (id) {
    const ch = chapters[id];
    if (!ch || !ch.beats || ch.beats.some(function (b) { return b.k === "kind"; })) return;
    const at = ch.beats.findIndex(function (b) { return b.k === "pick" || b.k === "quiz" || b.k === "recap"; });
    if (at < 0) return;
    const scenes = map[id].slice();
    if (scenes.length < 2) {
      const s = scenes[0];
      scenes.push(sc("Why it matters", "Design pauses on the Grand River and says the idea out loud. A named current is easier to steer than a hidden leak.", s.label, s.clue, "Name the bend, then steer.", s.motif));
    }
    const beats = scenes.map(function (s, i) {
      return { k: "kind", id: lib + "-" + id + "-" + i, n: i + 1, of: scenes.length, motif: s.motif || motif, icon: s.motif || motif, day: s.day, story: s.story, label: s.label, clue: s.clue, say: s.say };
    });
    beats.push({ k: "ready", title: "On the river", btn: "Ready to try?", say: "You saw the bend in Design's river. Ready to try?" });
    beats.forEach(function (beat, i) { ch.beats.splice(at + i, 0, beat); });
    n++;
  });
  return n;
}
const G = {
  c02: [sc("The offer", "Design is hired at a store on Grand River. The offer is the gate that lets a paycheck stream begin.", "Job offer", "It names the work and the pay. It does not hold tax back.", "The offer opens the river. It is not the tax paper."),
    sc("Who he is", "Next he shows who he is, so the employer knows the worker. That paper checks identity. It does not choose the tax.", "Form I-9", "It is about identity, not the tax taken out of pay.", "The I-9 keeps the stream honest about who is working."),
    sc("The tax gate", "Then Design fills the paper that tells the employer how much federal income tax to hold back. That gate sits on the stream before payday.", "Form W-4", "Look for the federal tax paper, not the ID form or the bank form.", "The W-4 is the gate that sets federal tax held back.")],
  c03: [sc("The stretch", "Design works a stretch of days on Grand River. That stretch is the pay period, the water still moving.", "Pay period", "It is a span of days, not one payday.", "The pay period is the length of river you already worked."),
    sc("The landing", "Later, the money is sent. That single day is the pay date, when the stream reaches him.", "Pay date", "It is one day, after the days he worked.", "The pay date is when the stream arrives.")],
  c04: [sc("Hours times rate", "Design's stream is hours times the rate. More hours can fill the river even if the rate looks smaller.", "Gross pay", "Multiply hours by the rate. Do not borrow another job's hours.", "Gross pay is the stream before anything is taken out.")],
  c05: [sc("Past forty", "On a different adult story, work past 40 hours can add a faster side stream called overtime.", "Overtime", "Add the regular stream and the overtime stream.", "Overtime is extra current after the regular hours.")],
  c06: [sc("Two kinds of takeouts", "Some water leaves Design's river for the government. A retirement contribution is a choice to set water aside, not a tax.", "Not a tax", "A tax is for a government. A benefit can be a choice.", "A leak to savings is not the same as a tax gate.")],
  c07: [sc("Held back", "Withholding is tax held back along the way. A refund can mean too much was held, not that the river paid no tax.", "Refund", "The tax was still figured. A refund is the extra sent back.", "A refund means the dam held extra, not zero.")],
  c08: [sc("Two gates", "FICA is two gates on the same stream: Social Security and Medicare. You add both. One gate is not the whole dam.", "FICA", "Add both parts. Do not stop after the first rate.", "FICA is the pair of gates, not a single drop.")],
  c09: [sc("Where you stand", "The same salary can land differently. City tax can change with where you live and where you work.", "Place", "Detroit, a suburb, and another city are not the same current.", "Where you stand on the river can change what you keep.")],
  c10: [sc("Extra held back", "Design can ask for extra federal tax to be held back. That takes water out. The stream that arrives gets smaller.", "Extra withholding", "Extra tax comes out. Net pay does not grow.", "More held at the dam means less in the boat today.")],
  c11: [sc("Not every gate", "A deduction is not subtracted before every tax. Some change one wage. Some leave another tax stream alone.", "Not every tax", "Ask which stream the deduction touches.", "One gate does not drain every channel.")],
  c12: [sc("The running total", "YTD is the river since January 1. Four matching paychecks add. One check is not the whole year.", "Year to date", "Add the checks. Do not stop at one.", "YTD is how far the stream has already flowed.")],
  c13: [sc("Trust, then look", "Design's stub can be short on hours. A quiet mistake can stay in the current unless he speaks up and shows his record.", "Speak up", "Be polite. Keep your own count of hours.", "If the river mark is wrong, do not wait in silence.")],
  c14: [sc("Two docks", "Net pay can split. Part may land in checking and part in savings. A smaller deposit is not always a leak.", "Split deposit", "Add the docks before you call it lost.", "Follow every branch of the stream before you panic.")],
  c15: [sc("A need", "Bus fare that gets Design to work keeps the stream flowing. A need protects the river.", "Need", "If he cannot get to work, he cannot earn.", "A need keeps the boat moving."),
    sc("A want", "A second pair of fancy shoes is extra. The river still flows without that want.", "Want", "He already has what the job requires.", "A want is a side pool, not the main current."),
    sc("A goal", "Money set aside for a surprise is a goal. It waits downstream. It is not spent today.", "Goal", "It is for later, not for a leak today.", "A goal is water you park for a later bend.")],
  c16: [sc("What arrives", "A plan can only give jobs to money that arrives. That is net pay, the stream after the gates.", "Net pay", "Gross is before the takeouts. Net is what lands.", "Steer from the water that is actually in the boat.")],
  c17: [sc("One job", "One dollar cannot be both the emergency pool and a new phone. Give every drop one job.", "One job", "The same dollar cannot swim two places at once.", "If a dollar has two jobs, the river is leaking.")]
};
const C = {
  d01: [sc("Last week", "Design's first stream was a paycheck, gross minus what was held back. This week a new current can pull tomorrow's water backward.", "Look back", "Remember the paycheck before you judge a payment.", "The river remembers last week's stream.")],
  d02: [sc("Already in the boat", "Design pays for a snack with money already in his pocket. That water is here. Borrowing pulls a current from next month.", "Cash now", "Money you already hold is not a loan.", "Spending today's water is not the same as borrowing tomorrow's.")],
  d03: [sc("Different boats", "A debit card spends your own stream. A credit card borrows. They do not leave the same wake.", "Debit or credit", "Debit uses your money. Credit uses borrowed money.", "Not every plastic card stirs the same current.")],
  d04: [sc("The extra water", "Borrowed money can ask for more than the price. That extra is the cost of the current, not just the sticker.", "Cost of borrowing", "The price and the extra you pay are different.", "The current's toll is not the same as the item's price.")],
  d05: [sc("APR", "APR is the yearly rate on the borrowed stream. A small monthly ripple can still be a costly current.", "APR", "Do not judge only the monthly splash.", "The yearly current matters more than one small wave.")],
  d06: [sc("The trap", "Paying only the minimum keeps the current pulling. The balance stays in the river longer and costs more.", "Minimum payment", "The smaller payment can be the longer, costlier ride.", "A tiny payment can leave you stuck in the current.")],
  d07: [sc("One pool", "Money saved for a surprise should not also buy today's want. Mixing them opens a leak.", "Separate pools", "The emergency pool and the purchase are different jobs.", "Do not drain the safety pool to feed a want.")],
  d08: [sc("A new map", "No credit history means the map is thin. Thin is not the same as a bad score.", "New file", "Empty is not the same word as bad.", "A quiet stretch of river is not a storm.")],
  d09: [sc("Three maps", "More than one company can keep a report. A line on one map and not another is not automatic fraud.", "Bureaus", "Check each map before you shout leak.", "Different maps of the same river can disagree.")],
  d10: [sc("Not your ZIP", "Living in Detroit does not, by itself, set a score. The score reads how you borrowed and paid.", "What counts", "Place is not the score. History is.", "The river scores the wake you leave, not the dock's name.")],
  d11: [sc("Still on the map", "A zero balance can still show. Closed is not the same as erased.", "Still listed", "Zero does not always mean gone.", "A dry channel can remain on the map.")],
  d12: [sc("Old wake", "A paid-off loan can still appear later. Old and paid is not automatically a mistake.", "History stays", "Paid off can remain visible for a while.", "The river keeps some wake even after the boat has passed.")],
  d13: [sc("Public marks", "Some public records, like a bankruptcy, can stay on a report for years. The mark is not a secret ripple.", "Public record", "Some marks are allowed to stay a long time.", "A public mark is a post driven into the bank.")],
  d14: [sc("Who looked", "A hard look often comes from an application. Checking your own report is a soft look.", "Inquiry", "Your own look is not the same as applying.", "Reading your own map does not punch a new hole in the bank.")],
  d15: [sc("How full", "Utilization is the balance divided by the limit. A full pool is a louder signal than an empty one.", "Utilization", "Compare what is used with what is allowed.", "A pool filled to the brim pulls harder on the score.")],
  d16: [sc("Read the line", "A closed loan paid as agreed is not the same as an open balance or a collection. Read each line of the current.", "The line", "Closed and paid is a different story from unpaid.", "Name the line before you call it a leak.")],
  d17: [sc("A lock", "A freeze or a fraud alert can restrict new accounts. It is a lock on the dock, not a magic erase of old marks.", "A lock", "It limits new openings. It does not rewrite history.", "A lock slows new boats. It does not drain the past.")]
};
const S3 = {
  e01: [sc("The paycheck stream", "Last week Design learned gross pay is hours times rate, before the gates. Profit in a business is a different channel.", "Gross pay", "Hours times rate is the job stream.", "Remember the paycheck stream before you judge a business stream.")],
  e02: [sc("A liked idea", "Design loves an idea on Grand River. Liking it does not mean the stream of profit has started.", "Not yet profit", "A great idea is not cash and not profit.", "An idea is a map. Profit is water that actually arrives.")],
  e03: [sc("Streams differ", "Money can come as a job, a sale, or something that repeats. Repeating income and passive income are not the same channel.", "Kinds of income", "Ask who does the work and whether it repeats.", "Name the stream before you call it easy water.")],
  e04: [sc("Whose boat", "Money a project receives is not automatically Design's spending money. The business boat and the personal boat are different.", "Business money", "Receipts are not the same as personal cash.", "Do not bail the business water straight into your pocket.")],
  e06: [sc("Who it is for", "A stream needs a real audience. 'Everyone' is a fog. A named group is a dock you can reach.", "Audience", "Specific people beat a blur.", "Steer toward a dock you can see.")],
  e07: [sc("Will they pay", "Friends can like the idea and still not pay. A promise of money is a different current from a compliment.", "Payment", "Kind words are not a paid invoice.", "Applause is not water in the boat.")],
  e09: [sc("Costs first", "Costs leave the stream before you call the rest profit. Money spent is not profit sitting in the river.", "Costs", "Subtract what it cost to earn.", "Profit is what remains after the leaks of cost.")],
  e10: [sc("Asked, not landed", "An invoice asks for payment. Unpaid means the cash has not reached the dock yet.", "Invoice", "Asked for is not the same as received.", "A bill you send is not yet a stream in the bank.")],
  e11: [sc("The top line", "Revenue is the water that sales bring in. It is not the same as what the owner keeps.", "Revenue", "The top of the river is not the water you take home.", "A wide river can still leave the captain with a small cup.")],
  e12: [sc("Profit and cash", "Profit can be counted before every customer pays. Cash flow is the water that actually moved.", "Cash flow", "Profit and cash can be different numbers.", "A number on paper is not always water you can pour.")],
  e13: [sc("Own and owe", "Assets are what the boat holds. Liabilities are what it still owes. Equity is what remains.", "Equity", "Subtract what is owed from what is owned.", "Equity is the river you truly hold after the debts.")],
  e14: [sc("The crossing", "Break-even is where the stream covers its costs. If the price is not above the cost that rises with each sale, the math cannot find a useful crossing.", "Break-even", "Price has to clear the cost that comes with each unit.", "You cannot cross if each step sinks the boat.")],
  e15: [sc("A name on paper", "Forming an LLC gives the boat a legal name. It does not, by itself, fill the boat with profit.", "A legal form", "Paperwork is not the same as profit.", "A flag on the mast does not make the wind.")],
  e16: [sc("Not a sale", "Money the owner puts in is not a sale. A sale is a customer paying for the work.", "Owner money", "A contribution is not revenue.", "Water you pour in yourself is not a customer's stream.")],
  e17: [sc("A plan is a map", "A revenue plan is a map of streams you hope for. It is not cash already in the hold.", "A plan", "A plan is not money received.", "Do not spend a map as if it were the river.")],
  e18: [sc("Still not profit", "A great idea alone does not mean the business makes a profit. The stream still has to cover its leaks.", "Prove it", "Idea, revenue, and profit are three words.", "The river pays profit only after the leaks are named.")]
};
const D = {
  e01: [sc("Under the sign", "A sign on the river shows a monthly number. The full cost of living sits under the surface.", "Under the surface", "The advertised number is not the whole depth.", "Look under the water before you drop anchor.")],
  e02: [sc("The sign", "The price on a sign is the part you see. Owning has more water under it: upkeep, tax, and surprise.", "Full cost", "Add what the sign leaves out.", "The shining surface is not the depth of the river.")],
  e04: [sc("Take-home dock", "A housing plan should start from take-home pay, the stream that actually arrives, not the gross before the gates.", "Take-home", "Gross is before the holdbacks. Take-home is what you can steer.", "Anchor the plan in water you can spend.")],
  e05: [sc("Read the lease", "A lease is a promise on paper. Count the first month once. Do not pour the same water into the total twice.", "Count once", "A deposit, rent, and fees are different drops.", "Do not tax the same gallon twice.")],
  e06: [sc("Two inspectors", "An appraiser values the house for the loan. A home inspector looks for what is broken. They are different boats.", "Inspector", "Value and condition are not the same visit.", "One look at the dock does not check the hull.")],
  e08: [sc("The payment grows", "A fixed rate can hold the loan part still. Taxes, insurance, and upkeep can still lift the whole housing stream.", "The whole payment", "Fixed interest is not a frozen total.", "One calm channel does not freeze the whole river.")],
  e09: [sc("Page one", "Page 1 of a Loan Estimate is an estimate. It is not a promise that nothing else will be due at the dock.", "An estimate", "Estimated is not the same as final and complete.", "An estimate is a sketch of the river, not the tide itself.")],
  e10: [sc("The safety pool", "Cash to close can drink from savings. After the purchase, check whether the emergency pool is still full.", "Cash to close", "The down payment is not the only water due.", "Do not empty the safety pool and call the boat safe.")],
  e12: [sc("A new owner", "The seller's tax bill does not always stay the same for the next owner. The city can reset the mark.", "Tax can change", "Last year's bill is not a promise.", "A new captain can face a different toll on the same dock.")],
  e13: [sc("Yes from the lender", "A lender's yes means they will float the loan. It does not finish your question: can you live with the payment?", "Your yes", "Their approval is not your affordability.", "Their current and your boat are not the same choice.")],
  e14: [sc("Two harbors", "Renting and buying are two harbors. Renting is not automatically wasted water.", "Compare", "Each harbor has a real cost.", "Pick the harbor that fits the life you are steering.")],
  e15: [sc("More than the car note", "A car ad shows a payment. Fuel, insurance, and upkeep are more current under that number.", "Full car cost", "The ad is not the whole monthly stream.", "The payment on the sign is only one channel.")],
  e18: [sc("Still not the whole cost", "A monthly sign, even a lower one, is not the full cost of a home. Add what sits under the surface.", "The sign", "Monthly is not the whole depth.", "Do not steer by the shiniest number on the water.")]
};
const V = {
  e01: [sc("What remains", "After a paycheck, what remains is the water you can protect. A storm can still hit that pool.", "What you keep", "Gross minus what is held back is the start.", "Protect the water that made it past the dam.")],
  e02: [sc("A levee", "A levee gives the river a place to rise. It does not stop every storm or every accident.", "A levee", "Protection lowers harm. It does not erase risk.", "A levee guides the flood. It does not ban the rain.")],
  e04: [sc("A contract", "Insurance is a contract, not a hug. Two policies with the same premium can protect different things.", "Read the contract", "Same price does not mean same protection.", "The paper is the levee. The price tag is not.")],
  e05: [sc("The exclusion", "If a peril is excluded, that storm is outside the levee. Read the line before you rely on it.", "Exclusion", "Excluded means this policy does not pay that harm.", "A hole in the levee is written in the exclusions.")],
  e06: [sc("When it happens", "The lowest premium is not automatically the lowest cost when something goes wrong. Deductibles and limits sit in the water.", "The real cost", "Add the deductible and the limits, not just the premium.", "A cheap levee can still leave you bailing.")],
  e07: [sc("Whose walls", "A landlord's policy covers the building. It does not automatically cover the tenant's furniture and clothes.", "Tenant or landlord", "Ask whose things the policy names.", "Their levee may not wrap your belongings.")],
  e08: [sc("Which coverage", "A dent from hail is a kind of harm. The coverage that responds depends on what the policy named.", "Match the harm", "Name the damage, then find the coverage.", "Not every storm hits the same gate.")],
  e09: [sc("Not a bill", "An Explanation of Benefits explains a health claim. It is not the same paper as a bill you must pay.", "EOB", "Explanation is not the invoice.", "A report on the current is not the toll itself.")],
  e11: [sc("Not a sales order", "A life-insurance lesson shows how protection can help a family. It is not an order to buy one policy.", "Learn first", "A calculator is practice, not a command to buy.", "Study the levee before anyone sells you a wall.")],
  e12: [sc("The name on the form", "A will and a beneficiary form can name different people. The form on the account can steer that stream.", "Beneficiary", "The will does not automatically rewrite every form.", "The name on the channel decides where that water goes.")],
  e14: [sc("Instructions", "A written list helps people find things. It is not the same as a will that the law will enforce.", "A list", "A list informs. A will is a legal tool.", "A note in a bottle is not the same as a legal levee.")],
  e16: [sc("A backup", "One device and no copy means a single storm can sink the digital stream. A backup is a second channel.", "Backup", "One copy is a single point of failure.", "Do not keep the whole river in one cup.")]
};
const B = {
  e01: [sc("Do not rush the bridge", "A same-day demand to sign is a push. Design can read before he steps onto the bridge.", "Slow down", "A deadline is not a reason to skip the words.", "A bridge you cannot see is not yours yet.")],
  e02: [sc("Not every span", "The biggest dollar sign is not automatically your bridge. Ask what you give and what you keep.", "Not every offer", "Size is not the same as fit.", "A wide bridge can still charge a toll you cannot pay.")],
  e03: [sc("A real signature", "This lesson uses a pretend contract. A minor should not sign a real commercial deal alone to finish a story.", "Practice only", "Pretend paper is not a live signature.", "We walk the bridge in practice. We do not leap in real life.")],
  e04: [sc("Who is on the other side", "Before Design crosses, he asks who the other party is. A rush is not a reason to skip the reading.", "Know who", "Name the people before you trust the span.", "Look at who built the bridge before you step.")],
  e05: [sc("The work named", "A vague scope is a fog on the bridge. Clear work protects the person doing it.", "Scope", "If the job is fuzzy, the duty can grow without pay.", "Name the planks or the bridge can shift under you.")],
  e06: [sc("Not in the bank", "Money promised at the end is not money already on the dock. A first payment is only that drop.", "Timing", "A schedule is not the full amount in hand.", "Do not spend the far side of the bridge today.")],
  e07: [sc("What you give", "If you hand over the idea at signing, you may not own it while you wait to be paid.", "Ownership", "Read what the signature transfers.", "A toll can be the idea itself, not only cash.")],
  e08: [sc("Per hour", "The same profit spread over more hours is a thinner stream per hour. Time is part of the value.", "Rate of pay", "Divide what remains by the hours.", "A long bridge can shrink the water you earn each hour.")],
  e10: [sc("Two offers", "A higher salary is not automatically a higher life. Take-home, hours, and costs change the landing.", "Compare the life", "Look past the biggest salary number.", "The taller bridge is not always the safer crossing.")],
  e11: [sc("Employee or not", "An employee and a contractor ride different rules. Missing a form does not erase income you may still report.", "The role", "The label changes taxes and duties.", "The channel you ride changes the dam you meet.")],
  e12: [sc("Your name", "Design's name can have value. A school rule can still limit how a student may be paid to promote.", "Your name", "Value and the rules can both be true.", "Your name is a bridge. Read who is allowed to cross.")],
  e13: [sc("A license", "A license can let someone use the work for a time. It does not always give away ownership.", "License", "Use for a while is not the same as selling the idea.", "You can share a channel and still own the spring.")],
  e14: [sc("What you give up", "Paper profit assumes the customers arrive. If they do not, the map was richer than the river.", "Assumptions", "A spreadsheet is not cash received.", "Do not spend a bridge that has not been built.")],
  e15: [sc("A better question", "A polite question can open a gate. It does not guarantee the other side will change the deal.", "Ask", "Asking is allowed. A yes is not promised.", "A question is an oar. It does not steer their boat.")]
};
const Dam = {
  e01: [sc("Water held", "Part of a paycheck is held before it reaches the boat. The dam is that hold, not a trick.", "The dam", "What remains is after the holdback.", "Name the dam before you spend the whole river.")],
  e02: [sc("Not one tax", "Not every dollar is taxed the same way. Wages, gifts, and business money can meet different gates.", "Different tax", "Ask what kind of money it is.", "The dam does not treat every stream alike.")],
  e04: [sc("Two boxes", "On a W-2, one box can be wages and another the tax already held. They are not the same kind of number.", "Box 1 and box 2", "Wages and tax withheld do different jobs.", "One mark on the dam is not the other mark.")],
  e05: [sc("Today and later", "Less withheld can make today look richer and later harder. A bigger paycheck is not a smaller tax bill by magic.", "Withholding", "Today's splash and the year's tax are different.", "Opening the dam today can flood you at the end of the year.")],
  e06: [sc("Count once", "The same payment should not be poured into income twice. One stream, one count.", "Once", "If two forms name one payment, reconcile them.", "Do not make the river pay tax on the same gallon twice.")],
  e07: [sc("A deduction", "A business deduction can lower taxable profit. It does not automatically refund the same dollars.", "Deduction", "Lowering the base is not a full refund.", "A deduction slows the dam. It is not a refund of the whole river.")],
  e09: [sc("Both halves", "An employee rate is not both halves of Social Security and Medicare. A self-employed person can face both sides.", "Both halves", "Ask who pays the other half.", "The dam has two banks. One rate may be only your bank.")],
  e10: [sc("Still might file", "Being a dependent teen does not automatically mean no filing duty. The rules still ask about the income.", "Filing", "Dependent is not the same word as exempt.", "A small boat can still owe a stop at the dam.")],
  e11: [sc("Slices", "Tax brackets are slices. A higher slice does not paint every earlier dollar with that same rate.", "Brackets", "Only the top slice uses the top rate.", "The dam taxes the river in layers, not one flat flood.")],
  e12: [sc("Deduction or credit", "A deduction changes the income the tax is figured on. A credit cuts the tax itself. They are not equal drops.", "Credit", "A credit and a deduction do different math.", "One tool lowers the water. The other lowers the toll.")],
  e15: [sc("More than federal", "A federal return does not answer every Michigan or Detroit question. Other dams can still stand downstream.", "State and city", "Federal is not the only gate.", "Passing one dam does not mean the river is done.")],
  e16: [sc("More time to file", "An extension can allow more time to file the papers. It does not, by itself, give more time to pay the tax.", "Extension", "Filing time and payment time can differ.", "The dam may still want the water on the old day.")]
};
const A = {
  e01: [sc("How far", "Design looks back at the paycheck stream, gross minus what was held. The tools he builds should serve that real river.", "Look back", "Start from what you already learned.", "You steer better when you remember the water behind you.")],
  e02: [sc("A picture is not the tool", "A drawing of a calculator does not add numbers. A tool has to work when someone tries it.", "It has to work", "A picture is not a working product.", "A map of the river is not a boat that floats.")],
  e04: [sc("Test the wingman", "AI can suggest a course. Design still tests it before he trusts the current.", "Test it", "A smooth answer can still be wrong.", "Do not let a pretty current steer you untested.")],
  e07: [sc("Run it", "A test that was never run cannot be marked passed. The boat has to leave the dock.", "Run the test", "Unrun is not passed.", "A plan to sail is not a crossing.")],
  e08: [sc("What you give", "A free plan can still take rights, data, or the work. Free does not mean you gave nothing.", "Read the terms", "Free can still have a toll.", "A free dock can still charge you in what you hand over.")],
  e09: [sc("Three ways", "One tool can earn as a product, a class, or a license. You do not have to hit a big sales number to learn the map.", "Three streams", "The lesson is the map, not a sales promise.", "Three channels can leave one spring. None is a promise of a flood.")],
  e11: [sc("When it pays", "Break-even is where the streams cover the leaks. Early sales may not have crossed that line yet.", "Break-even", "Covering costs comes before calling it profit.", "The river earns when the incoming water clears the leaks.")]
};
const n = install("grand", "stream", G) + install("current", "current", C) + install("streams", "stream", S3) + install("depth", "house", D) + install("levee", "shield", V) + install("bridge", "bridge", B) + install("dam", "dam", Dam) + install("architect", "steer", A);
R.storyChapters = n;
})();
