function updateTime() {
  const now = new Date();

  // Bangladesh Standard Time (BST) timezone (Asia/Dhaka)
  const bangladeshTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));

  // End of today (Bangladesh time)
  const endOfDay = new Date(bangladeshTime);
  endOfDay.setHours(23, 59, 59, 999);

  // End of this year (Bangladesh time)
  const endOfYear = new Date(bangladeshTime.getFullYear(), 11, 31, 23, 59, 59, 999);

  // Calculate remaining time
  const diffDay = endOfDay - bangladeshTime;
  const diffYear = endOfYear - bangladeshTime;

  // Remaining hours, minutes, seconds for today
  const hoursRemainingToday = Math.floor(diffDay / (1000 * 60 * 60));
  const minutesRemainingToday = Math.floor(diffDay / (1000 * 60)); // total minutes remaining today
  const secondsRemainingToday = Math.floor(diffDay / 1000); // total seconds remaining today

  // Finished hours, minutes, seconds for today
  const hoursFinishedToday = 24 - hoursRemainingToday;
  const minutesFinishedToday = 1440 - minutesRemainingToday; // 24 hours * 60 minutes = 1440
  const secondsFinishedToday = 86400 - secondsRemainingToday; // 24 hours * 60 minutes * 60 seconds = 86400

  // Remaining hours, minutes, seconds for the year
  const hoursRemainingThisYear = Math.floor(diffYear / (1000 * 60 * 60));
  const minutesRemainingThisYear = Math.floor(diffYear / (1000 * 60)); // total minutes remaining this year
  const secondsRemainingThisYear = Math.floor(diffYear / 1000); // total seconds remaining this year

  // Finished hours, minutes, seconds for the year
  const hoursFinishedThisYear = 8760 - hoursRemainingThisYear; // 365 days * 24 hours = 8760
  const minutesFinishedThisYear = 525600 - minutesRemainingThisYear; // 365 days * 24 hours * 60 minutes = 525600
  const secondsFinishedThisYear = 31536000 - secondsRemainingThisYear; // 365 days * 24 hours * 60 minutes * 60 seconds = 31536000

  // Remaining days and months for the year
  const daysRemainingThisYear = Math.floor(diffYear / (1000 * 60 * 60 * 24));
  const monthsRemainingThisYear = 12 - bangladeshTime.getMonth(); // Subtract current month from 12

  // Finished days and months for the year
  const daysFinishedThisYear = 365 - daysRemainingThisYear; // Assuming 365 days in the year
  const monthsFinishedThisYear = 12 - monthsRemainingThisYear;

  // Display results
  document.getElementById("hoursRemainingToday").textContent = hoursRemainingToday;
  document.getElementById("minutesRemainingToday").textContent = minutesRemainingToday;
  document.getElementById("secondsRemainingToday").textContent = secondsRemainingToday;

  document.getElementById("hoursFinishedToday").textContent = hoursFinishedToday;
  document.getElementById("minutesFinishedToday").textContent = minutesFinishedToday;
  document.getElementById("secondsFinishedToday").textContent = secondsFinishedToday;

  document.getElementById("hoursRemainingThisYear").textContent = hoursRemainingThisYear;
  document.getElementById("minutesRemainingThisYear").textContent = minutesRemainingThisYear;
  document.getElementById("secondsRemainingThisYear").textContent = secondsRemainingThisYear;

  document.getElementById("hoursFinishedThisYear").textContent = hoursFinishedThisYear;
  document.getElementById("minutesFinishedThisYear").textContent = minutesFinishedThisYear;
  document.getElementById("secondsFinishedThisYear").textContent = secondsFinishedThisYear;

  document.getElementById("daysRemainingThisYear").textContent = daysRemainingThisYear;
  document.getElementById("daysFinishedThisYear").textContent = daysFinishedThisYear;

  document.getElementById("monthsRemainingThisYear").textContent = monthsRemainingThisYear;
  document.getElementById("monthsFinishedThisYear").textContent = monthsFinishedThisYear;
}

// Update every second
setInterval(updateTime, 1000);
updateTime();
