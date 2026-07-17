$(document).ready(function () {

    $(".movie-card").each(function () {

        let ratings = [];

        $(this).find(".stars span").click(function () {

            let card = $(this).closest(".movie-card");
            let rating = parseInt($(this).attr("data-rate"));

            ratings.push(rating);

            let total = 0;

            for (let i = 0; i < ratings.length; i++) {
                total += ratings[i];
            }

            let average = (total / ratings.length).toFixed(1);

            card.find(".user-rating").text(rating);
            card.find(".average").text(average);

            card.find(".stars span").css("color", "#999");

            card.find(".stars span").each(function () {

                if ($(this).data("rate") <= rating) {
                    $(this).css("color", "gold");
                }

            });
            let feedback = "";

            if (rating == 5)
                feedback = "Excellent ⭐⭐⭐⭐⭐";
            else if (rating == 4)
                feedback = "Very Good ⭐⭐⭐⭐";
            else if (rating == 3)
                feedback = "Good ⭐⭐⭐";
            else if (rating == 2)
                feedback = "Average ⭐⭐";
            else
                feedback = "Poor ⭐";

            card.find(".feedback").text(feedback);

            updateOverallAverage();

        });

    });

    function updateOverallAverage() {

        let total = 0;
        let count = 0;

        $(".average").each(function () {

            let avg = parseFloat($(this).text());

            if (avg > 0) {
                total += avg;
                count++;
            }

        });

        if (count > 0) {

            $("#overallAverage").text((total / count).toFixed(1) + " ⭐");

        } else {

            $("#overallAverage").text("0.0 ⭐");

        }

    }

});