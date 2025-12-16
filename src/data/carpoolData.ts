// Carpool parent database from the Kidpool dataset
// Each entry represents a parent with their child's activity information

export interface ParentEntry {
  id: string;
  parentName: string;
  kidName: string;
  homeAddress: string;
  activityAddress: string;
  activityVenue: string;
  phone: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  city: string;
}

// Extract city from address
function extractCity(address: string): string {
  const match = address.match(/,\s*([^,]+),\s*CA/);
  return match ? match[1].trim() : 'Unknown';
}

// Extract venue name from activity address
function extractVenueName(address: string): string {
  const match = address.match(/^([^,]+)/);
  return match ? match[1].trim() : address;
}

// Parse the raw data
const rawData = `Sarah Gupta,Aarav,"4112 Alameda Dr, Dublin, CA 94568","Dublin Gymnastics & Sports, 1779 Old Crow Canyon Rd, Danville, CA 94526",(925) 289-7912,Monday,3:00 PM,4:00 PM
Lisa Desai,Ryan,"534 Canyon View Dr, Alamo, CA 94507","Studio 925 Dance & Cheer, 3711 San Ramon Valley Blvd, Alamo, CA 94507",(925) 803-5557,Sunday,3:00 PM,4:00 PM
Arjun Garcia,Leela,"2647 Canyon View Dr, Dublin, CA 94568","San Ramon Soccer Club Fields, 1619 Stoneridge Dr, Dublin, CA 94568",(925) 299-6881,Sunday,5:00 PM,7:00 PM
Rakesh Patel,Mia,"8885 Camino Ramon, Pleasanton, CA 94588","San Ramon Soccer Club Fields, 9144 Village Pkwy, Pleasanton, CA 94588",(925) 843-6925,Friday,4:00 PM,5:00 PM
Priya Wilson,Kunal,"1407 Alameda Dr, Dublin, CA 94568","Studio 925 Dance & Cheer, 4654 San Ramon Valley Blvd, San Ramon, CA 94582",(925) 850-6977,Tuesday,5:00 PM,7:00 PM
Lisa Wilson,Maya,"2903 Alameda Dr, San Ramon, CA 94582","Little Stars Music School, 6316 Village Pkwy, Danville, CA 94526",(925) 855-4598,Saturday,5:00 PM,6:00 PM
Michael Patel,Leela,"4486 Crow Canyon Rd, Pleasanton, CA 94588","Valley STEM Robotics Club, 9392 Dublin Blvd, Danville, CA 94526",(925) 417-9179,Thursday,6:00 PM,7:00 PM
Nina Mehta,Kunal,"8930 Norris Canyon Rd, Alamo, CA 94507","Studio 925 Dance & Cheer, 9660 Stoneridge Dr, Alamo, CA 94507",(925) 570-4593,Tuesday,7:00 PM,9:00 PM
Sonia Patel,Anya,"2721 Hopyard Rd, Danville, CA 94526","San Ramon Soccer Club Fields, 6404 Stoneridge Dr, Alamo, CA 94507",(925) 810-8668,Friday,5:00 PM,6:00 PM
Deepa Gupta,Ava,"4471 Broadmoor Dr, Alamo, CA 94507","Bright Minds Tutoring, 7223 Camino Ramon, San Ramon, CA 94582",(925) 664-1053,Saturday,5:00 PM,6:00 PM
Ritu Gupta,Noah,"8417 Canyon View Dr, Dublin, CA 94568","NextGen Coding Lab, 2746 Old Crow Canyon Rd, Danville, CA 94526",(925) 997-9689,Monday,7:00 PM,9:00 PM
Varun Sharma,Anya,"5138 Alameda Dr, Dublin, CA 94568","Tri-Valley Swim Center, 9395 Bollinger Canyon Rd, San Ramon, CA 94582",(925) 287-8962,Sunday,3:00 PM,4:00 PM
Meera Wilson,Tara,"2805 Norris Canyon Rd, Alamo, CA 94507","Danville Youth Theater, 7032 Alcosta Blvd, Alamo, CA 94507",(925) 752-4295,Saturday,5:00 PM,7:00 PM
Deepa Miller,Rohan,"8579 Arnold Dr, Pleasanton, CA 94588","Tri-Valley Swim Center, 3781 Bollinger Canyon Rd, San Ramon, CA 94582",(925) 546-1344,Friday,7:00 PM,8:00 PM
Monica Desai,Aarav,"1064 Alameda Dr, San Ramon, CA 94582","Valley STEM Robotics Club, 614 Dublin Blvd, San Ramon, CA 94582",(925) 272-9423,Tuesday,5:00 PM,7:00 PM
Lisa Brown,Kabir,"9540 Dublin Blvd, Alamo, CA 94507","Pleasanton Skating Rink, 7849 Stoneridge Dr, Danville, CA 94526",(925) 394-2545,Monday,6:00 PM,8:00 PM
Jason Garcia,Sanjay,"1712 Alcosta Blvd, San Ramon, CA 94582","Dublin Gymnastics & Sports, 5659 Bollinger Canyon Rd, Pleasanton, CA 94588",(925) 454-4139,Tuesday,7:00 PM,9:00 PM
Meera Garcia,Riya,"7679 Alameda Dr, Dublin, CA 94568","Little Stars Music School, 9116 Bollinger Canyon Rd, San Ramon, CA 94582",(925) 251-9856,Sunday,3:00 PM,4:00 PM
Kiran Desai,Riya,"8056 Dublin Blvd, Pleasanton, CA 94588","Danville Youth Theater, 6670 Broadmoor Dr, Danville, CA 94526",(925) 368-7209,Monday,6:00 PM,8:00 PM
Kiran Lopez,Shaan,"9205 Dublin Blvd, Pleasanton, CA 94588","Tri-Valley Swim Center, 4961 Alcosta Blvd, Danville, CA 94526",(925) 259-9883,Monday,5:00 PM,6:00 PM
Priya Davis,Tara,"8801 Mariposa Cir, Alamo, CA 94507","Zen Martial Arts Dojo, 1412 Camino Ramon, San Ramon, CA 94582",(925) 270-2113,Saturday,4:00 PM,6:00 PM
Raj Davis,Kunal,"9840 Alcosta Blvd, Alamo, CA 94507","San Ramon Soccer Club Fields, 6968 Hopyard Rd, Alamo, CA 94507",(925) 778-9565,Wednesday,5:00 PM,6:00 PM
Deepa Anderson,Leela,"4451 Village Pkwy, Danville, CA 94526","San Ramon Library Programs, 5015 San Ramon Valley Blvd, Danville, CA 94526",(925) 523-2188,Monday,6:00 PM,7:00 PM
Sonia Brown,Arjun,"4445 Alcosta Heights Dr, Alamo, CA 94507","Valley STEM Robotics Club, 1227 Alcosta Blvd, Dublin, CA 94568",(925) 578-5669,Tuesday,6:00 PM,8:00 PM
John Miller,Ryan,"9186 Shadow Creek Dr, San Ramon, CA 94582","Valley STEM Robotics Club, 2300 Village Pkwy, San Ramon, CA 94582",(925) 318-2753,Saturday,7:00 PM,8:00 PM
Nina Reddy,Olivia,"5717 Canyon View Dr, Danville, CA 94526","Zen Martial Arts Dojo, 8104 Village Pkwy, Dublin, CA 94568",(925) 252-2512,Saturday,6:00 PM,8:00 PM
Priya Sharma,Leela,"4391 Mariposa Cir, Danville, CA 94526","Zen Martial Arts Dojo, 7107 Old Crow Canyon Rd, Pleasanton, CA 94588",(925) 209-2832,Monday,4:00 PM,5:00 PM
Asha Fernandes,Ethan,"2526 Hopyard Rd, Alamo, CA 94507","Thunder Hoops Basketball Academy, 5150 Dublin Blvd, Danville, CA 94526",(925) 240-6862,Tuesday,4:00 PM,5:00 PM
Ravi Brown,Kiran,"2632 Alameda Dr, Alamo, CA 94507","Pleasanton Skating Rink, 3000 Stoneridge Dr, Danville, CA 94526",(925) 225-3938,Saturday,5:00 PM,7:00 PM
Rakesh Wilson,Mia,"4471 Mariposa Cir, Danville, CA 94526","Studio 925 Dance & Cheer, 734 San Ramon Valley Blvd, San Ramon, CA 94582",(925) 427-4269,Sunday,6:00 PM,8:00 PM
Carlos Desai,Kunal,"3264 Village Pkwy, San Ramon, CA 94582","Bright Minds Tutoring, 1237 Village Pkwy, Dublin, CA 94568",(925) 559-9346,Thursday,7:00 PM,9:00 PM
Amit Gupta,Maya,"9612 Norris Canyon Rd, Danville, CA 94526","San Ramon Soccer Club Fields, 9874 Stoneridge Dr, San Ramon, CA 94582",(925) 553-6139,Thursday,7:00 PM,8:00 PM
Neha Davis,Arjun,"827 Hopyard Rd, Dublin, CA 94568","Zen Martial Arts Dojo, 8921 Alcosta Blvd, San Ramon, CA 94582",(925) 572-8066,Monday,5:00 PM,7:00 PM
Deepa Gupta,Mia,"8408 Shadow Creek Dr, Dublin, CA 94568","NextGen Coding Lab, 6692 Village Pkwy, Pleasanton, CA 94588",(925) 767-3085,Tuesday,6:00 PM,8:00 PM
Deepa Singh,Olivia,"5030 Village Pkwy, Alamo, CA 94507","Danville Youth Theater, 106 Village Pkwy, Alamo, CA 94507",(925) 493-4443,Thursday,7:00 PM,9:00 PM
Kelly Lopez,Sanjay,"8475 Dublin Blvd, Danville, CA 94526","San Ramon Library Programs, 1489 Village Pkwy, Danville, CA 94526",(925) 727-6491,Monday,4:00 PM,6:00 PM
Michael Iyer,Kabir,"857 Alameda Dr, San Ramon, CA 94582","Canyon View Tennis Center, 1293 San Ramon Valley Blvd, Pleasanton, CA 94588",(925) 624-4185,Saturday,6:00 PM,8:00 PM
Neha Desai,Kabir,"1846 Hopyard Rd, San Ramon, CA 94582","Valley Dance & Arts Studio, 8586 San Ramon Valley Blvd, Danville, CA 94526",(925) 251-5082,Sunday,3:00 PM,5:00 PM
Meera Lopez,Ava,"9257 Broadmoor Dr, Alamo, CA 94507","Canyon View Tennis Center, 8370 Stoneridge Dr, Pleasanton, CA 94588",(925) 761-8305,Tuesday,6:00 PM,8:00 PM
Nina Desai,Noah,"8640 Dublin Blvd, Dublin, CA 94568","Bright Minds Tutoring, 7306 Bollinger Canyon Rd, Danville, CA 94526",(925) 930-5681,Tuesday,5:00 PM,7:00 PM
Anita Brown,Diya,"2571 Alameda Dr, Danville, CA 94526","Dublin Gymnastics & Sports, 2603 Alcosta Blvd, Pleasanton, CA 94588",(925) 265-7797,Thursday,5:00 PM,7:00 PM
Jason Patel,Arjun,"6481 Bollinger Canyon Rd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 7914 Broadmoor Dr, Alamo, CA 94507",(925) 560-5892,Sunday,6:00 PM,8:00 PM
Alex Brown,Olivia,"8099 Alameda Dr, Danville, CA 94526","Studio 925 Dance & Cheer, 8056 Broadmoor Dr, Dublin, CA 94568",(925) 598-6507,Saturday,6:00 PM,7:00 PM
Asha Lopez,Kabir,"8851 Bollinger Canyon Rd, Alamo, CA 94507","Canyon View Tennis Center, 9346 Broadmoor Dr, Pleasanton, CA 94588",(925) 285-8022,Tuesday,6:00 PM,7:00 PM
Priya Kapoor,Aditi,"3567 Arnold Dr, Dublin, CA 94568","NextGen Coding Lab, 6311 Village Pkwy, Dublin, CA 94568",(925) 970-7906,Wednesday,3:00 PM,5:00 PM
Amit Brown,Ishaan,"3773 Crow Canyon Rd, Dublin, CA 94568","Pleasanton Skating Rink, 608 Alcosta Blvd, San Ramon, CA 94582",(925) 404-1333,Friday,4:00 PM,5:00 PM
Meera Johnson,Ava,"9340 Canyon View Dr, San Ramon, CA 94582","Dublin Gymnastics & Sports, 4298 Dublin Blvd, Pleasanton, CA 94588",(925) 371-2876,Sunday,4:00 PM,6:00 PM
Raj Davis,Aarav,"9533 Village Pkwy, Dublin, CA 94568","Dublin Gymnastics & Sports, 3349 Bollinger Canyon Rd, Pleasanton, CA 94588",(925) 806-4978,Monday,5:00 PM,6:00 PM
Rakesh Davis,Ishaan,"8828 Hopyard Rd, Dublin, CA 94568","San Ramon Soccer Club Fields, 8389 Dublin Blvd, Dublin, CA 94568",(925) 212-7882,Sunday,6:00 PM,7:00 PM
Jason Fernandes,Noah,"2606 Hopyard Rd, Pleasanton, CA 94588","Dublin Gymnastics & Sports, 8648 Village Pkwy, Danville, CA 94526",(925) 830-9817,Sunday,6:00 PM,8:00 PM
Jason Davis,Maya,"4122 Crow Canyon Rd, Dublin, CA 94568","Valley STEM Robotics Club, 7485 Alcosta Blvd, Dublin, CA 94568",(925) 968-8613,Friday,7:00 PM,9:00 PM
Anita Sharma,Tara,"3079 Dublin Blvd, Dublin, CA 94568","NextGen Coding Lab, 4332 Dublin Blvd, Danville, CA 94526",(925) 486-5526,Friday,3:00 PM,4:00 PM
Sonia Desai,Mia,"8104 Alameda Dr, Pleasanton, CA 94588","San Ramon Library Programs, 8141 San Ramon Valley Blvd, Pleasanton, CA 94588",(925) 217-2524,Wednesday,4:00 PM,6:00 PM
Arjun Desai,Shaan,"6146 Dublin Blvd, Alamo, CA 94507","Zen Martial Arts Dojo, 5732 Stoneridge Dr, Alamo, CA 94507",(925) 963-6419,Wednesday,6:00 PM,8:00 PM
Carlos Kapoor,Kunal,"3255 Broadmoor Dr, San Ramon, CA 94582","Dublin Gymnastics & Sports, 8879 Camino Ramon, San Ramon, CA 94582",(925) 396-4545,Saturday,6:00 PM,8:00 PM
Rohan Davis,Zara,"9877 Shadow Creek Dr, Alamo, CA 94507","Danville Youth Theater, 3280 Village Pkwy, San Ramon, CA 94582",(925) 432-6912,Tuesday,5:00 PM,6:00 PM
Arjun Brown,Kabir,"845 Alcosta Blvd, Dublin, CA 94568","Bright Minds Tutoring, 2168 San Ramon Valley Blvd, Alamo, CA 94507",(925) 305-1200,Friday,5:00 PM,7:00 PM
Varun Lopez,Leela,"941 Norris Canyon Rd, Danville, CA 94526","San Ramon Soccer Club Fields, 1170 Stoneridge Dr, Pleasanton, CA 94588",(925) 703-2213,Friday,3:00 PM,4:00 PM
Meera Davis,Shaan,"4166 Camino Ramon, San Ramon, CA 94582","Pleasanton Skating Rink, 6918 Hopyard Rd, Alamo, CA 94507",(925) 810-4697,Sunday,7:00 PM,9:00 PM
Kelly Lopez,Shaan,"7125 Shadow Creek Dr, Alamo, CA 94507","Canyon View Tennis Center, 1086 Hopyard Rd, Alamo, CA 94507",(925) 957-2625,Sunday,4:00 PM,5:00 PM
Nina Wilson,Diya,"4029 Mariposa Cir, Danville, CA 94526","San Ramon Soccer Club Fields, 2664 Broadmoor Dr, Alamo, CA 94507",(925) 618-8381,Saturday,7:00 PM,9:00 PM
Carlos Patel,Kunal,"4732 Arnold Dr, Dublin, CA 94568","San Ramon Library Programs, 3924 Village Pkwy, San Ramon, CA 94582",(925) 840-4241,Thursday,3:00 PM,4:00 PM
Sarah Mehta,Maya,"1269 Alcosta Blvd, Danville, CA 94526","Pleasanton Skating Rink, 5139 Hopyard Rd, Danville, CA 94526",(925) 966-5728,Thursday,3:00 PM,5:00 PM
Arjun Reddy,Liam,"4560 Stoneridge Dr, Pleasanton, CA 94588","Little Stars Music School, 7272 Bollinger Canyon Rd, Alamo, CA 94507",(925) 812-1653,Thursday,5:00 PM,7:00 PM
Amit Bhatia,Kunal,"9719 Bollinger Canyon Rd, Alamo, CA 94507","Canyon View Tennis Center, 759 Camino Ramon, Dublin, CA 94568",(925) 681-9502,Saturday,6:00 PM,8:00 PM
David Davis,Kiran,"1594 Dublin Blvd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 5560 Dublin Blvd, Dublin, CA 94568",(925) 886-2713,Sunday,4:00 PM,6:00 PM
Jason Anderson,Tara,"6661 Alcosta Blvd, Dublin, CA 94568","San Ramon Soccer Club Fields, 5253 Village Pkwy, Pleasanton, CA 94588",(925) 531-2899,Sunday,6:00 PM,7:00 PM
Deepa Brown,Sanjay,"988 Canyon View Dr, Pleasanton, CA 94588","NextGen Coding Lab, 8267 San Ramon Valley Blvd, Alamo, CA 94507",(925) 978-1845,Tuesday,5:00 PM,6:00 PM
Kiran Reddy,Sanjay,"2089 Bollinger Canyon Rd, Pleasanton, CA 94588","Pleasanton Skating Rink, 4020 Camino Ramon, Alamo, CA 94507",(925) 518-1224,Friday,6:00 PM,7:00 PM
Michael Gupta,Sanjay,"2622 Dublin Blvd, San Ramon, CA 94582","Zen Martial Arts Dojo, 4579 Stoneridge Dr, Dublin, CA 94568",(925) 694-8736,Tuesday,6:00 PM,7:00 PM
Neha Iyer,Olivia,"2336 Crow Canyon Rd, Alamo, CA 94507","Pleasanton Skating Rink, 6898 Dublin Blvd, Dublin, CA 94568",(925) 719-5377,Sunday,3:00 PM,5:00 PM
Rohan Reddy,Ethan,"8122 Alcosta Heights Dr, Alamo, CA 94507","Zen Martial Arts Dojo, 8035 Dublin Blvd, Pleasanton, CA 94588",(925) 540-9903,Thursday,6:00 PM,8:00 PM
Emily Iyer,Liam,"9468 Village Pkwy, Danville, CA 94526","Danville Youth Theater, 6830 Broadmoor Dr, Danville, CA 94526",(925) 525-8749,Saturday,6:00 PM,8:00 PM
Deepa Miller,Kabir,"706 Alcosta Heights Dr, Pleasanton, CA 94588","Canyon View Tennis Center, 5539 Bollinger Canyon Rd, Alamo, CA 94507",(925) 650-2633,Friday,6:00 PM,7:00 PM
Rohan Mehta,Kiran,"1325 Dublin Blvd, Danville, CA 94526","NextGen Coding Lab, 6612 Bollinger Canyon Rd, Dublin, CA 94568",(925) 536-9742,Thursday,5:00 PM,7:00 PM
Emily Brown,Ishaan,"1221 Alameda Dr, Alamo, CA 94507","Tri-Valley Swim Center, 1580 Stoneridge Dr, Dublin, CA 94568",(925) 300-2646,Thursday,4:00 PM,6:00 PM
Brian Sharma,Ishaan,"1019 Shadow Creek Dr, Dublin, CA 94568","NextGen Coding Lab, 7156 Camino Ramon, Dublin, CA 94568",(925) 450-9702,Thursday,7:00 PM,8:00 PM
David Singh,Diya,"6367 Alameda Dr, Alamo, CA 94507","Valley STEM Robotics Club, 9654 Camino Ramon, Pleasanton, CA 94588",(925) 437-8555,Saturday,5:00 PM,7:00 PM
Nina Wilson,Aarav,"4812 Mariposa Cir, Pleasanton, CA 94588","Little Stars Music School, 5761 Hopyard Rd, San Ramon, CA 94582",(925) 506-7951,Saturday,5:00 PM,7:00 PM
Emily Reddy,Arjun,"8016 Camino Ramon, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 9470 Dublin Blvd, Danville, CA 94526",(925) 788-5847,Saturday,5:00 PM,6:00 PM
Asha Wilson,Aditi,"232 Alcosta Blvd, Dublin, CA 94568","Dublin Gymnastics & Sports, 8238 Village Pkwy, Alamo, CA 94507",(925) 994-4770,Friday,5:00 PM,6:00 PM
Sarah Iyer,Olivia,"2340 Camino Ramon, Dublin, CA 94568","Bright Minds Tutoring, 7322 Broadmoor Dr, San Ramon, CA 94582",(925) 793-6977,Saturday,4:00 PM,5:00 PM
Kiran Reddy,Leela,"2977 Canyon View Dr, Pleasanton, CA 94588","Pleasanton Skating Rink, 8937 Dublin Blvd, Danville, CA 94526",(925) 743-9221,Wednesday,4:00 PM,6:00 PM
Kiran Johnson,Shaan,"1986 Arnold Dr, Dublin, CA 94568","Valley Dance & Arts Studio, 3796 Stoneridge Dr, San Ramon, CA 94582",(925) 770-6992,Monday,6:00 PM,7:00 PM
Nina Brown,Anya,"6138 Norris Canyon Rd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 6186 Bollinger Canyon Rd, Alamo, CA 94507",(925) 891-4830,Thursday,3:00 PM,5:00 PM
Kiran Martinez,Kunal,"7706 Shadow Creek Dr, San Ramon, CA 94582","San Ramon Soccer Club Fields, 2390 Broadmoor Dr, Pleasanton, CA 94588",(925) 238-5986,Thursday,3:00 PM,4:00 PM
Michael Brown,Kabir,"7532 San Ramon Valley Blvd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 9722 Camino Ramon, Alamo, CA 94507",(925) 624-2622,Sunday,6:00 PM,8:00 PM
Nina Patel,Liam,"3659 Arnold Dr, Dublin, CA 94568","Tri-Valley Swim Center, 6042 Bollinger Canyon Rd, Pleasanton, CA 94588",(925) 902-7018,Friday,5:00 PM,6:00 PM
Neha Kapoor,Arjun,"7550 Crow Canyon Rd, San Ramon, CA 94582","San Ramon Library Programs, 9883 Broadmoor Dr, Danville, CA 94526",(925) 251-6464,Tuesday,4:00 PM,5:00 PM
Sonia Brown,Arjun,"3638 Alameda Dr, Alamo, CA 94507","Pleasanton Skating Rink, 2517 Hopyard Rd, Dublin, CA 94568",(925) 202-5542,Sunday,4:00 PM,5:00 PM
Alex Kapoor,Riya,"522 Alcosta Heights Dr, San Ramon, CA 94582","NextGen Coding Lab, 3998 Hopyard Rd, San Ramon, CA 94582",(925) 531-1258,Tuesday,5:00 PM,6:00 PM
Meera Garcia,Ryan,"1141 Dublin Blvd, San Ramon, CA 94582","Pleasanton Skating Rink, 6031 Old Crow Canyon Rd, Pleasanton, CA 94588",(925) 807-2786,Thursday,7:00 PM,8:00 PM
John Patel,Mia,"5041 Arnold Dr, Alamo, CA 94507","Thunder Hoops Basketball Academy, 7947 Stoneridge Dr, San Ramon, CA 94582",(925) 636-2768,Thursday,6:00 PM,7:00 PM
Brian Bhatia,Leela,"2530 Crow Canyon Rd, Alamo, CA 94507","Bright Minds Tutoring, 9690 Old Crow Canyon Rd, Danville, CA 94526",(925) 929-6327,Thursday,7:00 PM,9:00 PM
Kelly Williams,Olivia,"1724 Camino Ramon, Pleasanton, CA 94588","Dublin Gymnastics & Sports, 3622 Stoneridge Dr, Alamo, CA 94507",(925) 662-4743,Thursday,5:00 PM,7:00 PM
Neha Garcia,Mia,"5220 Hopyard Rd, San Ramon, CA 94582","San Ramon Library Programs, 4276 Dublin Blvd, Dublin, CA 94568",(925) 356-8770,Monday,3:00 PM,4:00 PM
Sonia Garcia,Anya,"2231 Alcosta Blvd, Dublin, CA 94568","Zen Martial Arts Dojo, 9302 Dublin Blvd, Alamo, CA 94507",(925) 886-3002,Thursday,5:00 PM,7:00 PM
Emily Patel,Shaan,"5219 San Ramon Valley Blvd, Alamo, CA 94507","Canyon View Tennis Center, 8413 Alcosta Blvd, San Ramon, CA 94582",(925) 358-8900,Tuesday,3:00 PM,5:00 PM
Emily Brown,Rohan,"4664 Alameda Dr, San Ramon, CA 94582","Danville Youth Theater, 9290 Hopyard Rd, Pleasanton, CA 94588",(925) 828-1430,Friday,5:00 PM,6:00 PM
David Kapoor,Liam,"5667 San Ramon Valley Blvd, Dublin, CA 94568","Valley Dance & Arts Studio, 2447 Hopyard Rd, San Ramon, CA 94582",(925) 873-7566,Monday,4:00 PM,5:00 PM
Sonia Williams,Arjun,"6978 Arnold Dr, Pleasanton, CA 94588","Valley Dance & Arts Studio, 6162 Village Pkwy, Dublin, CA 94568",(925) 938-6314,Sunday,7:00 PM,8:00 PM
Brian Patel,Kabir,"915 Crow Canyon Rd, Danville, CA 94526","Little Stars Music School, 7047 San Ramon Valley Blvd, Dublin, CA 94568",(925) 821-8242,Thursday,5:00 PM,6:00 PM
Pooja Williams,Anya,"7143 Camino Ramon, Dublin, CA 94568","San Ramon Library Programs, 9817 San Ramon Valley Blvd, Dublin, CA 94568",(925) 739-6053,Monday,4:00 PM,6:00 PM
John Patel,Aarav,"5038 Canyon View Dr, Danville, CA 94526","Pleasanton Skating Rink, 4286 Village Pkwy, Danville, CA 94526",(925) 535-2965,Monday,6:00 PM,8:00 PM
David Mehta,Aditi,"3870 Stoneridge Dr, Alamo, CA 94507","Danville Youth Theater, 5902 Bollinger Canyon Rd, Alamo, CA 94507",(925) 606-1693,Thursday,3:00 PM,5:00 PM
Kiran Bhatia,Leela,"7133 Village Pkwy, Alamo, CA 94507","Bright Minds Tutoring, 1987 Stoneridge Dr, Pleasanton, CA 94588",(925) 221-6321,Tuesday,7:00 PM,9:00 PM
Asha Anderson,Rohan,"7255 Camino Ramon, San Ramon, CA 94582","Studio 925 Dance & Cheer, 9748 Stoneridge Dr, Danville, CA 94526",(925) 736-2288,Thursday,5:00 PM,7:00 PM
Michael Nair,Zara,"1351 Stoneridge Dr, Danville, CA 94526","Zen Martial Arts Dojo, 8455 Alcosta Blvd, San Ramon, CA 94582",(925) 994-6724,Wednesday,4:00 PM,5:00 PM
Raj Mehta,Maya,"2942 Alcosta Heights Dr, Danville, CA 94526","Valley Dance & Arts Studio, 8195 San Ramon Valley Blvd, San Ramon, CA 94582",(925) 972-8354,Saturday,7:00 PM,9:00 PM
Emily Miller,Leela,"7305 Crow Canyon Rd, Danville, CA 94526","Little Stars Music School, 5061 Village Pkwy, Pleasanton, CA 94588",(925) 805-1920,Wednesday,7:00 PM,8:00 PM
Carlos Lopez,Sanjay,"1032 San Ramon Valley Blvd, San Ramon, CA 94582","San Ramon Soccer Club Fields, 1579 Hopyard Rd, Dublin, CA 94568",(925) 808-9307,Thursday,6:00 PM,7:00 PM
Kelly Davis,Noah,"5367 Dublin Blvd, Danville, CA 94526","Valley Dance & Arts Studio, 1113 San Ramon Valley Blvd, Alamo, CA 94507",(925) 305-6626,Saturday,3:00 PM,4:00 PM
Priya Desai,Liam,"7299 Stoneridge Dr, Pleasanton, CA 94588","Canyon View Tennis Center, 2700 Dublin Blvd, Alamo, CA 94507",(925) 581-5634,Thursday,6:00 PM,8:00 PM
Deepa Martinez,Ishaan,"1179 Broadmoor Dr, Dublin, CA 94568","Zen Martial Arts Dojo, 6433 Village Pkwy, San Ramon, CA 94582",(925) 458-3463,Wednesday,3:00 PM,4:00 PM
Kiran Fernandes,Shaan,"2212 Crow Canyon Rd, Pleasanton, CA 94588","Zen Martial Arts Dojo, 6271 Dublin Blvd, Dublin, CA 94568",(925) 330-9624,Monday,6:00 PM,8:00 PM
Amit Fernandes,Shaan,"3609 Broadmoor Dr, Danville, CA 94526","Tri-Valley Swim Center, 3811 Camino Ramon, Pleasanton, CA 94588",(925) 358-2264,Wednesday,3:00 PM,4:00 PM
Deepa Nair,Zara,"2247 Village Pkwy, Alamo, CA 94507","Valley Dance & Arts Studio, 3062 Hopyard Rd, Danville, CA 94526",(925) 369-8170,Monday,6:00 PM,8:00 PM
Deepa Desai,Sanjay,"4768 Arnold Dr, Alamo, CA 94507","Zen Martial Arts Dojo, 4018 Village Pkwy, Danville, CA 94526",(925) 680-4178,Wednesday,7:00 PM,9:00 PM
Kelly Reddy,Zara,"8339 Stoneridge Dr, Pleasanton, CA 94588","Valley Dance & Arts Studio, 3371 Hopyard Rd, Pleasanton, CA 94588",(925) 341-5096,Monday,6:00 PM,8:00 PM
Alex Gupta,Liam,"2142 Shadow Creek Dr, Alamo, CA 94507","Pleasanton Skating Rink, 2726 Village Pkwy, San Ramon, CA 94582",(925) 660-9410,Tuesday,6:00 PM,7:00 PM
Kiran Desai,Sanjay,"536 Hopyard Rd, Dublin, CA 94568","Studio 925 Dance & Cheer, 8324 Dublin Blvd, San Ramon, CA 94582",(925) 441-7326,Monday,5:00 PM,6:00 PM
Amit Nair,Anya,"2492 Alcosta Heights Dr, Dublin, CA 94568","Bright Minds Tutoring, 7840 Camino Ramon, San Ramon, CA 94582",(925) 977-8685,Thursday,7:00 PM,8:00 PM
Brian Bhatia,Aarav,"3633 Alcosta Heights Dr, Dublin, CA 94568","Dublin Gymnastics & Sports, 8747 Stoneridge Dr, Alamo, CA 94507",(925) 313-5720,Tuesday,5:00 PM,6:00 PM
Priya Desai,Kiran,"7589 Crow Canyon Rd, Alamo, CA 94507","Danville Youth Theater, 8289 Hopyard Rd, San Ramon, CA 94582",(925) 748-1269,Saturday,7:00 PM,8:00 PM
Arjun Mehta,Shaan,"125 San Ramon Valley Blvd, Pleasanton, CA 94588","Canyon View Tennis Center, 6925 Camino Ramon, Danville, CA 94526",(925) 880-2402,Friday,5:00 PM,6:00 PM
Ritu Brown,Ryan,"9179 Bollinger Canyon Rd, Alamo, CA 94507","Danville Youth Theater, 7802 Broadmoor Dr, Pleasanton, CA 94588",(925) 850-7338,Wednesday,5:00 PM,6:00 PM
Ravi Bhatia,Rohan,"1798 Broadmoor Dr, Danville, CA 94526","Thunder Hoops Basketball Academy, 5872 Old Crow Canyon Rd, Danville, CA 94526",(925) 546-3868,Sunday,6:00 PM,8:00 PM
Sarah Singh,Kabir,"7598 Alcosta Blvd, San Ramon, CA 94582","Tri-Valley Swim Center, 817 Alcosta Blvd, Dublin, CA 94568",(925) 242-6170,Wednesday,7:00 PM,9:00 PM
Asha Brown,Tara,"699 Canyon View Dr, Dublin, CA 94568","NextGen Coding Lab, 883 Dublin Blvd, Dublin, CA 94568",(925) 479-3039,Sunday,5:00 PM,7:00 PM
Brian Chen,Mia,"6434 Broadmoor Dr, Pleasanton, CA 94588","Little Stars Music School, 8251 Dublin Blvd, Danville, CA 94526",(925) 731-5369,Sunday,3:00 PM,5:00 PM
Sonia Garcia,Olivia,"9037 Shadow Creek Dr, Danville, CA 94526","San Ramon Soccer Club Fields, 1411 Dublin Blvd, Dublin, CA 94568",(925) 876-5843,Wednesday,6:00 PM,8:00 PM
David Anderson,Sanjay,"7425 Alcosta Blvd, Dublin, CA 94568","Canyon View Tennis Center, 7226 Village Pkwy, Dublin, CA 94568",(925) 854-1939,Monday,6:00 PM,8:00 PM
Ritu Wilson,Riya,"2439 Arnold Dr, San Ramon, CA 94582","Valley Dance & Arts Studio, 1201 Alcosta Blvd, San Ramon, CA 94582",(925) 997-7001,Wednesday,6:00 PM,7:00 PM
John Mehta,Ava,"6177 San Ramon Valley Blvd, Pleasanton, CA 94588","Pleasanton Skating Rink, 1359 Hopyard Rd, Pleasanton, CA 94588",(925) 340-9674,Wednesday,6:00 PM,8:00 PM
Sarah Kapoor,Kunal,"524 Mariposa Cir, San Ramon, CA 94582","Zen Martial Arts Dojo, 6440 Old Crow Canyon Rd, Pleasanton, CA 94588",(925) 320-5288,Sunday,5:00 PM,7:00 PM
Lisa Martinez,Shaan,"3379 Camino Ramon, Pleasanton, CA 94588","Danville Youth Theater, 1313 San Ramon Valley Blvd, Danville, CA 94526",(925) 376-8292,Monday,5:00 PM,7:00 PM
Arjun Bhatia,Sofia,"4857 Shadow Creek Dr, Alamo, CA 94507","Dublin Gymnastics & Sports, 2952 Dublin Blvd, Danville, CA 94526",(925) 720-4673,Monday,4:00 PM,5:00 PM
Michael Johnson,Aarav,"9177 San Ramon Valley Blvd, Dublin, CA 94568","Pleasanton Skating Rink, 9138 Camino Ramon, Pleasanton, CA 94588",(925) 826-2412,Monday,5:00 PM,7:00 PM
Arjun Johnson,Ryan,"6808 Crow Canyon Rd, Pleasanton, CA 94588","NextGen Coding Lab, 1315 San Ramon Valley Blvd, Danville, CA 94526",(925) 677-9476,Wednesday,4:00 PM,5:00 PM
Pooja Mehta,Kiran,"1007 Camino Ramon, Alamo, CA 94507","Valley Dance & Arts Studio, 5082 Camino Ramon, Alamo, CA 94507",(925) 365-6286,Saturday,4:00 PM,6:00 PM
Ritu Reddy,Diya,"3316 Norris Canyon Rd, Dublin, CA 94568","San Ramon Library Programs, 5061 Hopyard Rd, Danville, CA 94526",(925) 746-2530,Friday,4:00 PM,5:00 PM
David Wilson,Olivia,"5631 Alcosta Blvd, Alamo, CA 94507","San Ramon Soccer Club Fields, 844 Hopyard Rd, San Ramon, CA 94582",(925) 471-4453,Sunday,7:00 PM,9:00 PM
John Miller,Aarav,"9038 Shadow Creek Dr, Pleasanton, CA 94588","Little Stars Music School, 4112 Stoneridge Dr, Dublin, CA 94568",(925) 504-8430,Monday,3:00 PM,4:00 PM
Kelly Garcia,Tara,"3442 Broadmoor Dr, Pleasanton, CA 94588","Valley Dance & Arts Studio, 5221 Dublin Blvd, Alamo, CA 94507",(925) 951-6658,Thursday,4:00 PM,6:00 PM
Ritu Brown,Anya,"4060 Arnold Dr, Dublin, CA 94568","Bright Minds Tutoring, 7466 Alcosta Blvd, San Ramon, CA 94582",(925) 344-2586,Monday,5:00 PM,7:00 PM
Emily Martinez,Kiran,"2716 Broadmoor Dr, Danville, CA 94526","Dublin Gymnastics & Sports, 5223 Alcosta Blvd, Alamo, CA 94507",(925) 981-3610,Thursday,7:00 PM,9:00 PM
Varun Reddy,Tara,"1575 Village Pkwy, San Ramon, CA 94582","Little Stars Music School, 4044 Alcosta Blvd, Alamo, CA 94507",(925) 797-6781,Monday,3:00 PM,5:00 PM
Varun Martinez,Noah,"4781 Bollinger Canyon Rd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 2294 Village Pkwy, San Ramon, CA 94582",(925) 944-6992,Sunday,6:00 PM,8:00 PM
Priya Chen,Ishaan,"9304 Canyon View Dr, Alamo, CA 94507","Zen Martial Arts Dojo, 4828 Bollinger Canyon Rd, Dublin, CA 94568",(925) 595-9261,Thursday,7:00 PM,9:00 PM
Asha Martinez,Ava,"2046 Alcosta Heights Dr, Alamo, CA 94507","Studio 925 Dance & Cheer, 6214 Dublin Blvd, San Ramon, CA 94582",(925) 771-6990,Sunday,4:00 PM,5:00 PM
John Williams,Aditi,"759 Alcosta Blvd, Alamo, CA 94507","Valley Dance & Arts Studio, 5556 San Ramon Valley Blvd, San Ramon, CA 94582",(925) 731-8487,Tuesday,7:00 PM,8:00 PM
Anita Martinez,Leela,"6538 Shadow Creek Dr, Danville, CA 94526","NextGen Coding Lab, 8411 Old Crow Canyon Rd, Alamo, CA 94507",(925) 745-9025,Saturday,7:00 PM,9:00 PM
Varun Sharma,Rohan,"1895 Hopyard Rd, Dublin, CA 94568","Bright Minds Tutoring, 536 Hopyard Rd, Alamo, CA 94507",(925) 685-5350,Saturday,7:00 PM,8:00 PM
Rohan Patel,Ethan,"2893 Stoneridge Dr, Pleasanton, CA 94588","Pleasanton Skating Rink, 6329 Camino Ramon, Alamo, CA 94507",(925) 897-4968,Monday,7:00 PM,8:00 PM
Lisa Sharma,Sanjay,"6961 Alcosta Heights Dr, Dublin, CA 94568","Dublin Gymnastics & Sports, 3440 Stoneridge Dr, Pleasanton, CA 94588",(925) 713-8726,Sunday,3:00 PM,4:00 PM
Ritu Iyer,Sofia,"7937 Stoneridge Dr, Dublin, CA 94568","NextGen Coding Lab, 2937 San Ramon Valley Blvd, Pleasanton, CA 94588",(925) 745-6608,Friday,5:00 PM,7:00 PM
John Johnson,Arjun,"4671 Shadow Creek Dr, Danville, CA 94526","Bright Minds Tutoring, 4835 Alcosta Blvd, Danville, CA 94526",(925) 906-9011,Wednesday,6:00 PM,8:00 PM
Alex Kapoor,Shaan,"9495 Village Pkwy, San Ramon, CA 94582","Danville Youth Theater, 5754 Camino Ramon, Pleasanton, CA 94588",(925) 497-1689,Wednesday,3:00 PM,5:00 PM
Kiran Lopez,Noah,"7949 Canyon View Dr, Dublin, CA 94568","Danville Youth Theater, 8924 Village Pkwy, Danville, CA 94526",(925) 775-5450,Tuesday,3:00 PM,4:00 PM
Michael Patel,Ava,"3797 Alameda Dr, Alamo, CA 94507","San Ramon Soccer Club Fields, 6871 Dublin Blvd, San Ramon, CA 94582",(925) 934-8739,Monday,4:00 PM,5:00 PM
Alex Singh,Kiran,"7922 Canyon View Dr, Pleasanton, CA 94588","NextGen Coding Lab, 4776 Broadmoor Dr, Dublin, CA 94568",(925) 987-2465,Saturday,7:00 PM,8:00 PM
Alex Patel,Riya,"2980 Alcosta Blvd, Pleasanton, CA 94588","Pleasanton Skating Rink, 8216 Camino Ramon, Pleasanton, CA 94588",(925) 966-5742,Monday,3:00 PM,5:00 PM
Monica Martinez,Anya,"4762 Arnold Dr, Dublin, CA 94568","Zen Martial Arts Dojo, 8192 Camino Ramon, Alamo, CA 94507",(925) 716-8668,Wednesday,4:00 PM,5:00 PM
Anita Singh,Mia,"4315 Mariposa Cir, Pleasanton, CA 94588","Dublin Gymnastics & Sports, 5623 Village Pkwy, San Ramon, CA 94582",(925) 781-4164,Tuesday,7:00 PM,9:00 PM
Asha Garcia,Ryan,"1521 Village Pkwy, Dublin, CA 94568","Valley Dance & Arts Studio, 2403 San Ramon Valley Blvd, San Ramon, CA 94582",(925) 531-5064,Monday,5:00 PM,7:00 PM
Michael Lopez,Zara,"5500 Shadow Creek Dr, Dublin, CA 94568","Dublin Gymnastics & Sports, 9486 Broadmoor Dr, Alamo, CA 94507",(925) 467-6890,Saturday,4:00 PM,5:00 PM
Deepa Gupta,Sanjay,"2716 Village Pkwy, Dublin, CA 94568","Valley STEM Robotics Club, 5195 Bollinger Canyon Rd, Alamo, CA 94507",(925) 854-5833,Wednesday,7:00 PM,8:00 PM
Michael Mehta,Tara,"7554 San Ramon Valley Blvd, Danville, CA 94526","Dublin Gymnastics & Sports, 9098 San Ramon Valley Blvd, Pleasanton, CA 94588",(925) 975-9806,Sunday,4:00 PM,5:00 PM
Deepa Martinez,Diya,"7419 Stoneridge Dr, Alamo, CA 94507","San Ramon Soccer Club Fields, 9343 Bollinger Canyon Rd, Dublin, CA 94568",(925) 263-9972,Friday,4:00 PM,5:00 PM
David Nair,Ryan,"2004 Canyon View Dr, Pleasanton, CA 94588","Little Stars Music School, 1589 Old Crow Canyon Rd, Alamo, CA 94507",(925) 656-1911,Thursday,4:00 PM,6:00 PM
Kelly Davis,Ishaan,"7675 Shadow Creek Dr, Alamo, CA 94507","Studio 925 Dance & Cheer, 4269 Broadmoor Dr, San Ramon, CA 94582",(925) 963-4570,Friday,3:00 PM,4:00 PM
Jason Fernandes,Liam,"8966 Alcosta Blvd, San Ramon, CA 94582","Valley STEM Robotics Club, 7834 Broadmoor Dr, San Ramon, CA 94582",(925) 493-7698,Tuesday,4:00 PM,6:00 PM
Ravi Chen,Sanjay,"6254 Crow Canyon Rd, Pleasanton, CA 94588","Valley Dance & Arts Studio, 5797 Bollinger Canyon Rd, Alamo, CA 94507",(925) 382-9802,Thursday,7:00 PM,8:00 PM
Rohan Desai,Aarav,"4988 Arnold Dr, San Ramon, CA 94582","Studio 925 Dance & Cheer, 8815 Stoneridge Dr, Alamo, CA 94507",(925) 435-5055,Thursday,5:00 PM,6:00 PM
Nina Iyer,Mia,"627 Hopyard Rd, San Ramon, CA 94582","Pleasanton Skating Rink, 356 Alcosta Blvd, Alamo, CA 94507",(925) 411-2102,Monday,7:00 PM,8:00 PM
Kelly Martinez,Ava,"4109 Alcosta Blvd, San Ramon, CA 94582","Little Stars Music School, 3939 Old Crow Canyon Rd, Pleasanton, CA 94588",(925) 422-1924,Tuesday,7:00 PM,9:00 PM
Michael Davis,Leela,"9896 Broadmoor Dr, Alamo, CA 94507","Bright Minds Tutoring, 2447 Old Crow Canyon Rd, Danville, CA 94526",(925) 426-7775,Wednesday,5:00 PM,6:00 PM
Alex Davis,Mia,"7099 Dublin Blvd, Danville, CA 94526","NextGen Coding Lab, 6344 Old Crow Canyon Rd, San Ramon, CA 94582",(925) 526-7821,Thursday,4:00 PM,6:00 PM
Neha Singh,Zara,"7858 Alameda Dr, Alamo, CA 94507","Bright Minds Tutoring, 2465 San Ramon Valley Blvd, Danville, CA 94526",(925) 259-7761,Thursday,7:00 PM,8:00 PM
Neha Desai,Maya,"5511 Crow Canyon Rd, Danville, CA 94526","Danville Youth Theater, 6179 Bollinger Canyon Rd, Pleasanton, CA 94588",(925) 748-4120,Monday,5:00 PM,7:00 PM
Deepa Martinez,Olivia,"1292 Canyon View Dr, San Ramon, CA 94582","Dublin Gymnastics & Sports, 9256 Alcosta Blvd, Alamo, CA 94507",(925) 690-4422,Sunday,5:00 PM,7:00 PM
Kiran Sharma,Arjun,"2022 Dublin Blvd, Danville, CA 94526","Dublin Gymnastics & Sports, 3450 Stoneridge Dr, Danville, CA 94526",(925) 445-6269,Sunday,5:00 PM,7:00 PM
Kelly Brown,Noah,"5153 Norris Canyon Rd, Dublin, CA 94568","Zen Martial Arts Dojo, 8247 San Ramon Valley Blvd, Dublin, CA 94568",(925) 300-8692,Sunday,5:00 PM,6:00 PM
Ravi Nair,Kiran,"9316 Alameda Dr, San Ramon, CA 94582","Thunder Hoops Basketball Academy, 4372 Old Crow Canyon Rd, Danville, CA 94526",(925) 798-7841,Wednesday,4:00 PM,5:00 PM
Anita Desai,Aditi,"4126 Dublin Blvd, Alamo, CA 94507","San Ramon Library Programs, 5630 Village Pkwy, Alamo, CA 94507",(925) 981-9005,Saturday,6:00 PM,8:00 PM
David Fernandes,Riya,"9054 Dublin Blvd, Danville, CA 94526","Valley STEM Robotics Club, 8982 Broadmoor Dr, Danville, CA 94526",(925) 736-1554,Sunday,3:00 PM,4:00 PM
Pooja Sharma,Kiran,"3891 Crow Canyon Rd, Danville, CA 94526","Thunder Hoops Basketball Academy, 3683 Old Crow Canyon Rd, Danville, CA 94526",(925) 666-7114,Monday,7:00 PM,9:00 PM
Deepa Johnson,Aarav,"8819 Hopyard Rd, San Ramon, CA 94582","Thunder Hoops Basketball Academy, 8773 Village Pkwy, San Ramon, CA 94582",(925) 748-5697,Monday,7:00 PM,9:00 PM
Rakesh Singh,Anya,"8691 Alcosta Heights Dr, San Ramon, CA 94582","Tri-Valley Swim Center, 8725 Village Pkwy, Danville, CA 94526",(925) 562-5379,Sunday,6:00 PM,7:00 PM
Ravi Chen,Sanjay,"4084 Alameda Dr, Alamo, CA 94507","San Ramon Library Programs, 1420 Broadmoor Dr, Dublin, CA 94568",(925) 295-7640,Thursday,6:00 PM,8:00 PM
Priya Miller,Aarav,"1454 Dublin Blvd, Danville, CA 94526","San Ramon Library Programs, 5527 Hopyard Rd, Pleasanton, CA 94588",(925) 297-9653,Monday,4:00 PM,5:00 PM
Brian Anderson,Ethan,"4541 Alcosta Blvd, Pleasanton, CA 94588","San Ramon Library Programs, 4693 Old Crow Canyon Rd, San Ramon, CA 94582",(925) 777-1539,Tuesday,5:00 PM,6:00 PM
Lisa Davis,Kabir,"1360 Shadow Creek Dr, Pleasanton, CA 94588","Canyon View Tennis Center, 4039 Hopyard Rd, Danville, CA 94526",(925) 598-9856,Wednesday,6:00 PM,7:00 PM
Rakesh Anderson,Mia,"8304 San Ramon Valley Blvd, San Ramon, CA 94582","San Ramon Soccer Club Fields, 7261 Alcosta Blvd, San Ramon, CA 94582",(925) 277-6580,Friday,7:00 PM,9:00 PM
Pooja Nair,Aarav,"7481 Dublin Blvd, Dublin, CA 94568","NextGen Coding Lab, 9160 Stoneridge Dr, Danville, CA 94526",(925) 642-4043,Saturday,7:00 PM,9:00 PM
Sonia Martinez,Shaan,"1304 Crow Canyon Rd, Danville, CA 94526","Valley Dance & Arts Studio, 6325 Camino Ramon, Dublin, CA 94568",(925) 957-7383,Wednesday,5:00 PM,6:00 PM
Sonia Sharma,Shaan,"5996 Norris Canyon Rd, Pleasanton, CA 94588","Valley Dance & Arts Studio, 1530 Camino Ramon, San Ramon, CA 94582",(925) 641-8353,Friday,7:00 PM,9:00 PM
Raj Sharma,Diya,"9180 Crow Canyon Rd, Dublin, CA 94568","Canyon View Tennis Center, 5415 Stoneridge Dr, Alamo, CA 94507",(925) 212-5781,Thursday,6:00 PM,7:00 PM
Rohan Brown,Kunal,"8637 Mariposa Cir, Alamo, CA 94507","Valley Dance & Arts Studio, 2374 Village Pkwy, Pleasanton, CA 94588",(925) 508-5397,Thursday,4:00 PM,5:00 PM
David Garcia,Maya,"5011 Dublin Blvd, Pleasanton, CA 94588","NextGen Coding Lab, 4223 Alcosta Blvd, San Ramon, CA 94582",(925) 938-9123,Friday,7:00 PM,8:00 PM
Kelly Gupta,Kabir,"210 Village Pkwy, Dublin, CA 94568","Danville Youth Theater, 6324 Dublin Blvd, Dublin, CA 94568",(925) 650-6484,Thursday,7:00 PM,8:00 PM
Carlos Nair,Olivia,"7948 Broadmoor Dr, Danville, CA 94526","Studio 925 Dance & Cheer, 5328 Village Pkwy, Danville, CA 94526",(925) 952-9044,Friday,4:00 PM,6:00 PM
Neha Kapoor,Aditi,"1965 Canyon View Dr, Dublin, CA 94568","Zen Martial Arts Dojo, 3047 Old Crow Canyon Rd, Alamo, CA 94507",(925) 227-8563,Saturday,4:00 PM,6:00 PM
Rakesh Reddy,Liam,"6803 Dublin Blvd, San Ramon, CA 94582","San Ramon Library Programs, 5061 Alcosta Blvd, Danville, CA 94526",(925) 458-3525,Saturday,6:00 PM,8:00 PM
Sonia Lopez,Olivia,"9639 Village Pkwy, Pleasanton, CA 94588","Zen Martial Arts Dojo, 6953 Old Crow Canyon Rd, Alamo, CA 94507",(925) 237-6890,Saturday,7:00 PM,8:00 PM
Raj Desai,Ava,"2825 Alcosta Blvd, Dublin, CA 94568","San Ramon Library Programs, 6647 Dublin Blvd, Alamo, CA 94507",(925) 640-2735,Monday,3:00 PM,5:00 PM
Michael Williams,Mia,"9242 Alameda Dr, Alamo, CA 94507","NextGen Coding Lab, 6508 San Ramon Valley Blvd, Pleasanton, CA 94588",(925) 990-9199,Tuesday,5:00 PM,6:00 PM
Varun Gupta,Shaan,"1506 Camino Ramon, Pleasanton, CA 94588","NextGen Coding Lab, 5210 Dublin Blvd, Danville, CA 94526",(925) 666-4389,Friday,6:00 PM,8:00 PM
Varun Gupta,Sanjay,"5325 Crow Canyon Rd, Pleasanton, CA 94588","Thunder Hoops Basketball Academy, 1985 Broadmoor Dr, Dublin, CA 94568",(925) 551-2791,Saturday,4:00 PM,5:00 PM
Ritu Singh,Sofia,"5522 Hopyard Rd, Danville, CA 94526","Tri-Valley Swim Center, 6736 Camino Ramon, Pleasanton, CA 94588",(925) 390-8080,Thursday,3:00 PM,4:00 PM
Kelly Davis,Kiran,"172 Canyon View Dr, Pleasanton, CA 94588","Bright Minds Tutoring, 1125 Hopyard Rd, Danville, CA 94526",(925) 304-9796,Tuesday,5:00 PM,7:00 PM
Lisa Lopez,Anya,"8119 Stoneridge Dr, Dublin, CA 94568","Canyon View Tennis Center, 6467 Hopyard Rd, Dublin, CA 94568",(925) 601-2871,Wednesday,5:00 PM,7:00 PM
John Singh,Ava,"9769 Crow Canyon Rd, Dublin, CA 94568","NextGen Coding Lab, 2031 Alcosta Blvd, Danville, CA 94526",(925) 512-2916,Tuesday,5:00 PM,6:00 PM
Ritu Chen,Kiran,"2358 Village Pkwy, Alamo, CA 94507","Valley Dance & Arts Studio, 8073 Old Crow Canyon Rd, Pleasanton, CA 94588",(925) 910-3838,Friday,4:00 PM,6:00 PM
Carlos Mehta,Riya,"7489 Alcosta Blvd, Dublin, CA 94568","Thunder Hoops Basketball Academy, 8039 Camino Ramon, Dublin, CA 94568",(925) 399-7290,Friday,7:00 PM,9:00 PM
Jason Wilson,Tara,"7372 Dublin Blvd, Pleasanton, CA 94588","San Ramon Soccer Club Fields, 9363 Broadmoor Dr, Danville, CA 94526",(925) 979-4613,Wednesday,3:00 PM,5:00 PM
Michael Brown,Shaan,"7592 Dublin Blvd, Danville, CA 94526","Zen Martial Arts Dojo, 1954 Hopyard Rd, Alamo, CA 94507",(925) 316-5389,Sunday,7:00 PM,9:00 PM
Alex Patel,Zara,"9051 Canyon View Dr, Pleasanton, CA 94588","San Ramon Soccer Club Fields, 4155 Village Pkwy, Pleasanton, CA 94588",(925) 233-8368,Wednesday,5:00 PM,6:00 PM
Kelly Gupta,Zara,"3538 San Ramon Valley Blvd, Danville, CA 94526","San Ramon Library Programs, 7115 Camino Ramon, Alamo, CA 94507",(925) 830-3281,Sunday,4:00 PM,5:00 PM
Rakesh Patel,Ethan,"8820 Norris Canyon Rd, Dublin, CA 94568","Zen Martial Arts Dojo, 2858 Dublin Blvd, Alamo, CA 94507",(925) 920-5794,Wednesday,7:00 PM,9:00 PM
Emily Williams,Ava,"2321 Hopyard Rd, San Ramon, CA 94582","Bright Minds Tutoring, 2178 Camino Ramon, San Ramon, CA 94582",(925) 455-3396,Saturday,5:00 PM,6:00 PM
Pooja Wilson,Aditi,"2429 Norris Canyon Rd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 7505 Bollinger Canyon Rd, Pleasanton, CA 94588",(925) 848-2525,Thursday,7:00 PM,9:00 PM
Arjun Fernandes,Sanjay,"5462 Bollinger Canyon Rd, Pleasanton, CA 94588","Dublin Gymnastics & Sports, 7611 Dublin Blvd, San Ramon, CA 94582",(925) 264-9756,Thursday,4:00 PM,6:00 PM
Asha Iyer,Tara,"5389 Shadow Creek Dr, Dublin, CA 94568","Zen Martial Arts Dojo, 9568 Camino Ramon, Dublin, CA 94568",(925) 779-8951,Sunday,5:00 PM,6:00 PM
Priya Gupta,Noah,"366 Camino Ramon, Pleasanton, CA 94588","Little Stars Music School, 7579 Broadmoor Dr, Danville, CA 94526",(925) 638-4314,Saturday,4:00 PM,6:00 PM
David Kapoor,Diya,"4202 Crow Canyon Rd, Dublin, CA 94568","San Ramon Library Programs, 2811 Broadmoor Dr, Dublin, CA 94568",(925) 605-6005,Saturday,4:00 PM,6:00 PM
Sarah Bhatia,Liam,"117 Canyon View Dr, San Ramon, CA 94582","San Ramon Soccer Club Fields, 2274 Hopyard Rd, Pleasanton, CA 94588",(925) 431-9510,Saturday,6:00 PM,7:00 PM
Amit Anderson,Leela,"7019 Alcosta Heights Dr, San Ramon, CA 94582","San Ramon Soccer Club Fields, 3851 Stoneridge Dr, Pleasanton, CA 94588",(925) 291-2678,Monday,5:00 PM,7:00 PM
Brian Reddy,Kabir,"2281 Alcosta Heights Dr, Pleasanton, CA 94588","Zen Martial Arts Dojo, 9328 Broadmoor Dr, San Ramon, CA 94582",(925) 824-3688,Thursday,5:00 PM,6:00 PM
Sarah Mehta,Kiran,"7348 Canyon View Dr, Alamo, CA 94507","Valley STEM Robotics Club, 1746 Camino Ramon, San Ramon, CA 94582",(925) 970-3017,Friday,6:00 PM,8:00 PM
Jason Nair,Kabir,"4637 Crow Canyon Rd, Danville, CA 94526","Zen Martial Arts Dojo, 9946 Hopyard Rd, Danville, CA 94526",(925) 938-5668,Sunday,3:00 PM,5:00 PM
Lisa Williams,Olivia,"3190 Village Pkwy, Alamo, CA 94507","San Ramon Library Programs, 994 Alcosta Blvd, Dublin, CA 94568",(925) 706-7322,Monday,4:00 PM,6:00 PM
Sarah Martinez,Diya,"297 San Ramon Valley Blvd, Alamo, CA 94507","Valley Dance & Arts Studio, 6437 Hopyard Rd, Dublin, CA 94568",(925) 630-6986,Friday,4:00 PM,6:00 PM
Pooja Bhatia,Aarav,"1206 Bollinger Canyon Rd, Alamo, CA 94507","Tri-Valley Swim Center, 752 Broadmoor Dr, Dublin, CA 94568",(925) 607-9300,Wednesday,7:00 PM,9:00 PM
Jason Anderson,Aditi,"8891 Alcosta Heights Dr, San Ramon, CA 94582","San Ramon Soccer Club Fields, 5177 Bollinger Canyon Rd, Dublin, CA 94568",(925) 723-4329,Sunday,4:00 PM,6:00 PM
Neha Davis,Noah,"5181 Hopyard Rd, San Ramon, CA 94582","Thunder Hoops Basketball Academy, 4105 Bollinger Canyon Rd, Danville, CA 94526",(925) 644-2900,Thursday,7:00 PM,8:00 PM
Carlos Wilson,Mia,"2056 Bollinger Canyon Rd, Danville, CA 94526","Dublin Gymnastics & Sports, 285 Camino Ramon, Danville, CA 94526",(925) 708-6680,Friday,7:00 PM,9:00 PM
David Fernandes,Kabir,"2034 Bollinger Canyon Rd, Dublin, CA 94568","Pleasanton Skating Rink, 7134 Village Pkwy, Dublin, CA 94568",(925) 736-2046,Wednesday,7:00 PM,8:00 PM
Varun Lopez,Ryan,"1008 Dublin Blvd, Dublin, CA 94568","Valley Dance & Arts Studio, 6124 Camino Ramon, Alamo, CA 94507",(925) 461-2685,Friday,3:00 PM,4:00 PM
Rohan Williams,Aarav,"301 Alameda Dr, San Ramon, CA 94582","Little Stars Music School, 6063 Stoneridge Dr, San Ramon, CA 94582",(925) 353-3932,Sunday,3:00 PM,5:00 PM
Michael Nair,Kunal,"5341 Norris Canyon Rd, Pleasanton, CA 94588","Canyon View Tennis Center, 6208 Bollinger Canyon Rd, San Ramon, CA 94582",(925) 714-1862,Tuesday,4:00 PM,5:00 PM
Neha Bhatia,Sanjay,"5190 Broadmoor Dr, Dublin, CA 94568","Zen Martial Arts Dojo, 7583 Broadmoor Dr, San Ramon, CA 94582",(925) 577-4287,Wednesday,7:00 PM,9:00 PM
Rohan Martinez,Kunal,"6133 Dublin Blvd, Pleasanton, CA 94588","Dublin Gymnastics & Sports, 9054 Alcosta Blvd, Danville, CA 94526",(925) 354-1104,Thursday,3:00 PM,4:00 PM
Alex Fernandes,Noah,"5588 Bollinger Canyon Rd, San Ramon, CA 94582","Danville Youth Theater, 5138 Bollinger Canyon Rd, Pleasanton, CA 94588",(925) 410-9680,Tuesday,6:00 PM,8:00 PM
Priya Mehta,Liam,"1624 Alcosta Blvd, Dublin, CA 94568","Valley STEM Robotics Club, 8615 Stoneridge Dr, Danville, CA 94526",(925) 917-7102,Thursday,3:00 PM,4:00 PM
Ritu Mehta,Noah,"1326 Alcosta Blvd, Pleasanton, CA 94588","San Ramon Library Programs, 2241 Alcosta Blvd, Pleasanton, CA 94588",(925) 498-5276,Sunday,5:00 PM,7:00 PM
Arjun Nair,Leela,"4555 Alameda Dr, Pleasanton, CA 94588","Tri-Valley Swim Center, 2330 Hopyard Rd, San Ramon, CA 94582",(925) 311-3546,Monday,4:00 PM,6:00 PM
Kelly Nair,Kiran,"8880 San Ramon Valley Blvd, San Ramon, CA 94582","Little Stars Music School, 5151 San Ramon Valley Blvd, Danville, CA 94526",(925) 471-2964,Monday,4:00 PM,6:00 PM
Asha Anderson,Liam,"760 Canyon View Dr, Alamo, CA 94507","Valley Dance & Arts Studio, 1594 Alcosta Blvd, Dublin, CA 94568",(925) 564-7492,Friday,3:00 PM,5:00 PM
Nina Singh,Aarav,"7508 Alameda Dr, Pleasanton, CA 94588","Little Stars Music School, 1769 Camino Ramon, San Ramon, CA 94582",(925) 324-1195,Monday,4:00 PM,5:00 PM
Lisa Chen,Rohan,"9640 Norris Canyon Rd, San Ramon, CA 94582","Thunder Hoops Basketball Academy, 1156 Alcosta Blvd, San Ramon, CA 94582",(925) 861-8265,Sunday,4:00 PM,5:00 PM
Brian Nair,Anya,"7652 Alcosta Blvd, San Ramon, CA 94582","Valley STEM Robotics Club, 9502 Stoneridge Dr, Danville, CA 94526",(925) 941-7471,Thursday,3:00 PM,5:00 PM
Deepa Garcia,Riya,"3617 Mariposa Cir, Dublin, CA 94568","Bright Minds Tutoring, 7407 Camino Ramon, Dublin, CA 94568",(925) 235-5026,Saturday,5:00 PM,7:00 PM
Jason Brown,Tara,"1537 Norris Canyon Rd, San Ramon, CA 94582","Valley Dance & Arts Studio, 6968 Alcosta Blvd, Pleasanton, CA 94588",(925) 858-9614,Tuesday,7:00 PM,8:00 PM
Neha Anderson,Rohan,"9021 Dublin Blvd, Pleasanton, CA 94588","Valley STEM Robotics Club, 9367 Old Crow Canyon Rd, Dublin, CA 94568",(925) 529-7363,Wednesday,4:00 PM,5:00 PM
Anita Martinez,Kunal,"4702 Alcosta Blvd, San Ramon, CA 94582","Zen Martial Arts Dojo, 5956 Hopyard Rd, Pleasanton, CA 94588",(925) 438-3615,Monday,4:00 PM,5:00 PM
Nina Brown,Mia,"3694 Village Pkwy, San Ramon, CA 94582","Valley STEM Robotics Club, 2946 Camino Ramon, Dublin, CA 94568",(925) 442-6210,Sunday,5:00 PM,6:00 PM
Arjun Anderson,Rohan,"9334 Alcosta Heights Dr, Alamo, CA 94507","Tri-Valley Swim Center, 8164 Old Crow Canyon Rd, Alamo, CA 94507",(925) 516-3876,Thursday,3:00 PM,4:00 PM
Priya Desai,Olivia,"426 Stoneridge Dr, Danville, CA 94526","Thunder Hoops Basketball Academy, 5535 Hopyard Rd, Pleasanton, CA 94588",(925) 406-3137,Wednesday,4:00 PM,6:00 PM
Priya Sharma,Kabir,"2420 Camino Ramon, Alamo, CA 94507","Danville Youth Theater, 6078 Bollinger Canyon Rd, Alamo, CA 94507",(925) 582-7481,Friday,3:00 PM,5:00 PM
Carlos Nair,Kabir,"7257 Dublin Blvd, Danville, CA 94526","Valley Dance & Arts Studio, 9307 Hopyard Rd, Dublin, CA 94568",(925) 565-4657,Saturday,7:00 PM,8:00 PM
Neha Reddy,Mia,"2186 Mariposa Cir, Dublin, CA 94568","Dublin Gymnastics & Sports, 9485 Stoneridge Dr, San Ramon, CA 94582",(925) 989-1530,Tuesday,7:00 PM,9:00 PM
Kiran Martinez,Kunal,"1805 Dublin Blvd, Alamo, CA 94507","NextGen Coding Lab, 1374 Alcosta Blvd, Danville, CA 94526",(925) 555-6234,Tuesday,3:00 PM,5:00 PM
Kelly Sharma,Maya,"4188 Crow Canyon Rd, Danville, CA 94526","Bright Minds Tutoring, 1870 Broadmoor Dr, Dublin, CA 94568",(925) 249-7323,Thursday,6:00 PM,7:00 PM
Brian Garcia,Tara,"5854 Village Pkwy, Pleasanton, CA 94588","Danville Youth Theater, 7955 Hopyard Rd, San Ramon, CA 94582",(925) 866-4695,Tuesday,6:00 PM,7:00 PM
Rakesh Patel,Shaan,"5321 Norris Canyon Rd, San Ramon, CA 94582","San Ramon Soccer Club Fields, 5700 Camino Ramon, San Ramon, CA 94582",(925) 584-3636,Saturday,3:00 PM,4:00 PM
Anita Martinez,Olivia,"607 Hopyard Rd, Pleasanton, CA 94588","Canyon View Tennis Center, 7213 Camino Ramon, Danville, CA 94526",(925) 254-2659,Wednesday,4:00 PM,5:00 PM
Jason Anderson,Sofia,"4446 Shadow Creek Dr, Alamo, CA 94507","Tri-Valley Swim Center, 1671 Broadmoor Dr, Dublin, CA 94568",(925) 602-9043,Tuesday,3:00 PM,5:00 PM
Amit Garcia,Diya,"9933 Dublin Blvd, Dublin, CA 94568","San Ramon Soccer Club Fields, 521 Alcosta Blvd, Danville, CA 94526",(925) 374-5781,Monday,6:00 PM,7:00 PM
Carlos Chen,Tara,"4441 Crow Canyon Rd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 3129 Dublin Blvd, Alamo, CA 94507",(925) 590-7052,Tuesday,6:00 PM,7:00 PM
Nina Lopez,Sanjay,"3806 Norris Canyon Rd, Dublin, CA 94568","Thunder Hoops Basketball Academy, 2576 Bollinger Canyon Rd, Alamo, CA 94507",(925) 287-6632,Sunday,7:00 PM,9:00 PM
Pooja Davis,Kunal,"1099 Village Pkwy, Alamo, CA 94507","Studio 925 Dance & Cheer, 8873 San Ramon Valley Blvd, Alamo, CA 94507",(925) 786-4860,Thursday,5:00 PM,6:00 PM
Neha Anderson,Ishaan,"9458 Stoneridge Dr, Alamo, CA 94507","San Ramon Library Programs, 2515 Bollinger Canyon Rd, Alamo, CA 94507",(925) 975-8357,Tuesday,4:00 PM,5:00 PM
Rakesh Iyer,Kabir,"7036 Crow Canyon Rd, San Ramon, CA 94582","Tri-Valley Swim Center, 2522 Hopyard Rd, Pleasanton, CA 94588",(925) 464-6238,Saturday,3:00 PM,4:00 PM
Neha Brown,Aditi,"5443 Norris Canyon Rd, Alamo, CA 94507","Little Stars Music School, 302 Hopyard Rd, Alamo, CA 94507",(925) 801-9561,Sunday,6:00 PM,7:00 PM
Jason Mehta,Kabir,"9732 Camino Ramon, Alamo, CA 94507","Canyon View Tennis Center, 1754 Village Pkwy, San Ramon, CA 94582",(925) 748-6633,Thursday,5:00 PM,7:00 PM
Sarah Johnson,Ethan,"7850 Alcosta Blvd, Alamo, CA 94507","Bright Minds Tutoring, 6702 Camino Ramon, Danville, CA 94526",(925) 833-7581,Monday,6:00 PM,8:00 PM
Arjun Desai,Ishaan,"4500 San Ramon Valley Blvd, Pleasanton, CA 94588","NextGen Coding Lab, 5065 Village Pkwy, San Ramon, CA 94582",(925) 487-9054,Sunday,3:00 PM,4:00 PM
Meera Reddy,Mia,"5357 Norris Canyon Rd, Pleasanton, CA 94588","Canyon View Tennis Center, 1562 Alcosta Blvd, Pleasanton, CA 94588",(925) 652-4463,Sunday,6:00 PM,8:00 PM
Pooja Williams,Rohan,"8542 Mariposa Cir, San Ramon, CA 94582","Bright Minds Tutoring, 8403 Stoneridge Dr, San Ramon, CA 94582",(925) 338-9589,Friday,3:00 PM,4:00 PM
Lisa Iyer,Ishaan,"641 Arnold Dr, Danville, CA 94526","Valley STEM Robotics Club, 6004 Alcosta Blvd, San Ramon, CA 94582",(925) 480-7035,Sunday,6:00 PM,8:00 PM
Sarah Gupta,Ava,"4063 San Ramon Valley Blvd, San Ramon, CA 94582","Canyon View Tennis Center, 7408 Camino Ramon, Pleasanton, CA 94588",(925) 685-6730,Wednesday,4:00 PM,6:00 PM
Rohan Anderson,Diya,"549 Village Pkwy, Dublin, CA 94568","Valley Dance & Arts Studio, 9475 Alcosta Blvd, San Ramon, CA 94582",(925) 426-4688,Saturday,4:00 PM,6:00 PM
Sarah Garcia,Ryan,"245 Dublin Blvd, San Ramon, CA 94582","San Ramon Library Programs, 2937 Hopyard Rd, Danville, CA 94526",(925) 208-4666,Wednesday,7:00 PM,9:00 PM
Arjun Anderson,Noah,"7043 Village Pkwy, Dublin, CA 94568","Little Stars Music School, 4228 Alcosta Blvd, Dublin, CA 94568",(925) 677-5950,Saturday,7:00 PM,9:00 PM
Monica Gupta,Aarav,"6231 Shadow Creek Dr, Alamo, CA 94507","San Ramon Library Programs, 1871 San Ramon Valley Blvd, Dublin, CA 94568",(925) 265-6509,Wednesday,5:00 PM,7:00 PM
Nina Miller,Liam,"3186 Alcosta Heights Dr, Dublin, CA 94568","Pleasanton Skating Rink, 4037 Broadmoor Dr, Alamo, CA 94507",(925) 814-7620,Saturday,5:00 PM,6:00 PM
Rohan Sharma,Noah,"4943 Norris Canyon Rd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 6461 Broadmoor Dr, Pleasanton, CA 94588",(925) 797-4111,Wednesday,4:00 PM,6:00 PM
Kiran Wilson,Rohan,"5018 Mariposa Cir, Alamo, CA 94507","Valley Dance & Arts Studio, 4913 Bollinger Canyon Rd, Alamo, CA 94507",(925) 682-3096,Saturday,5:00 PM,6:00 PM
Deepa Nair,Noah,"3741 San Ramon Valley Blvd, San Ramon, CA 94582","Dublin Gymnastics & Sports, 5131 Stoneridge Dr, Danville, CA 94526",(925) 539-7089,Wednesday,7:00 PM,9:00 PM
Kelly Gupta,Tara,"9661 Crow Canyon Rd, San Ramon, CA 94582","Valley STEM Robotics Club, 3287 Old Crow Canyon Rd, Pleasanton, CA 94588",(925) 322-7253,Friday,5:00 PM,7:00 PM
Priya Mehta,Kabir,"5714 Hopyard Rd, Danville, CA 94526","Valley STEM Robotics Club, 7596 Camino Ramon, Alamo, CA 94507",(925) 523-3954,Sunday,3:00 PM,5:00 PM
Anita Miller,Riya,"1050 Bollinger Canyon Rd, Dublin, CA 94568","Bright Minds Tutoring, 3530 Camino Ramon, Pleasanton, CA 94588",(925) 790-3595,Thursday,3:00 PM,4:00 PM
John Garcia,Noah,"6709 Hopyard Rd, Pleasanton, CA 94588","Studio 925 Dance & Cheer, 176 Broadmoor Dr, Pleasanton, CA 94588",(925) 746-4267,Saturday,5:00 PM,6:00 PM
Brian Nair,Zara,"3222 Bollinger Canyon Rd, Alamo, CA 94507","San Ramon Library Programs, 4176 Alcosta Blvd, San Ramon, CA 94582",(925) 910-6641,Wednesday,4:00 PM,5:00 PM
Neha Williams,Ethan,"2836 Crow Canyon Rd, Dublin, CA 94568","Bright Minds Tutoring, 4864 San Ramon Valley Blvd, San Ramon, CA 94582",(925) 945-9524,Friday,7:00 PM,9:00 PM
Jason Wilson,Kabir,"8131 San Ramon Valley Blvd, Dublin, CA 94568","Valley Dance & Arts Studio, 6709 Broadmoor Dr, Danville, CA 94526",(925) 433-4675,Saturday,4:00 PM,5:00 PM
Rohan Sharma,Ethan,"2868 Camino Ramon, Alamo, CA 94507","Dublin Gymnastics & Sports, 712 Stoneridge Dr, Dublin, CA 94568",(925) 855-5190,Sunday,7:00 PM,8:00 PM
John Patel,Ava,"423 Alcosta Blvd, San Ramon, CA 94582","Studio 925 Dance & Cheer, 7379 Stoneridge Dr, San Ramon, CA 94582",(925) 326-9966,Wednesday,6:00 PM,7:00 PM
Lisa Anderson,Ava,"5033 Hopyard Rd, San Ramon, CA 94582","San Ramon Library Programs, 8624 Village Pkwy, San Ramon, CA 94582",(925) 837-3247,Thursday,3:00 PM,4:00 PM`;

// Parse the raw data into structured entries
function parseRawData(): ParentEntry[] {
  const lines = rawData.split('\n');
  const entries: ParentEntry[] = [];
  
  lines.forEach((line, index) => {
    // Parse CSV line handling quoted fields
    const parts: string[] = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        parts.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    parts.push(current.trim());
    
    if (parts.length >= 8) {
      const [parentName, kidName, homeAddress, activityAddress, phone, dayOfWeek, startTime, endTime] = parts;
      
      entries.push({
        id: `parent-${index}`,
        parentName,
        kidName,
        homeAddress,
        activityAddress,
        activityVenue: extractVenueName(activityAddress),
        phone,
        dayOfWeek,
        startTime,
        endTime,
        city: extractCity(homeAddress)
      });
    }
  });
  
  return entries;
}

// Export parsed data
export const PARENT_DATABASE: ParentEntry[] = parseRawData();

// Get unique activity venues
export function getActivityVenues(): string[] {
  const venues = new Set(PARENT_DATABASE.map(p => p.activityVenue));
  return Array.from(venues).sort();
}

// Get unique cities
export function getCities(): string[] {
  const cities = new Set(PARENT_DATABASE.map(p => p.city));
  return Array.from(cities).sort();
}

// Get parents by city/area
export function getParentsByArea(area: string): ParentEntry[] {
  const areaLower = area.toLowerCase();
  return PARENT_DATABASE.filter(p => {
    const city = p.city.toLowerCase();
    if (areaLower.includes('san ramon') || areaLower.includes('tri-valley')) {
      return city === 'san ramon' || city === 'dublin' || city === 'pleasanton' || city === 'danville' || city === 'alamo';
    }
    if (areaLower.includes('dublin') || areaLower.includes('pleasanton')) {
      return city === 'dublin' || city === 'pleasanton';
    }
    return city.includes(areaLower) || areaLower.includes(city);
  });
}

// Get count of parents in area
export function getParentCountByArea(area: string): number {
  return getParentsByArea(area).length;
}

