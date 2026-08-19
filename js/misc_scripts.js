$(document).ready(

    function() {
        $("#button_add_row").on(
            "click",
            function () {

                // New row
                var row_value = $("#grocery_table").data("row_value") + 1;

                var new_row = $("<tr>").attr(
                    {
                        id : `row_${row_value}`
                    }
                ).appendTo("#grocery_table");

                // Item cell
                var cell_item = $("<td>").attr(
                    {
                        id : `cell_item_${row_value}`
                    }
                ).appendTo(new_row);

                $("<input>").attr(
                    {
                        type : "text",
                        id : `input_item_${row_value}`,
                        name :  `item_${row_value}`
                    }
                ).prop(
                    "required",
                    true
                ).appendTo(
                    cell_item
                );

                // Category cell
                var cell_category = $("<td>").attr(
                    {
                        id : `cell_category_${row_value}`
                    }
                ).appendTo(new_row);

                $("<input>").attr(
                    {
                        type : "text",
                        id : `input_category_${row_value}`,
                        name :  `category_${row_value}`
                    }
                ).prop(
                    "required",
                    true
                ).appendTo(
                    cell_category
                );

                // Price cell
                var cell_price = $("<td>").attr(
                    {
                        id : `cell_price_${row_value}`
                    }
                ).appendTo(new_row);

                $("<input>").attr(
                    {
                        type : "number",
                        step : "any",
                        id : `input_price_${row_value}`,
                        name :  `price_${row_value}`
                    }
                ).prop(
                    "required",
                    true
                ).appendTo(
                    cell_price
                );

                // Delete row button
                var cell_delete_row_button = $("<td>").attr(
                    {
                        id : `cell_delete_row_button_${row_value}`
                    }
                ).appendTo(new_row);

                $("<button>").attr(
                    {
                        class : "w-100 btn btn-danger",
                        id : `button_delete_row_${row_value}`,
                        value : row_value,
                        type : "button"
                    }
                ).text(
                    "X"
                ).appendTo(
                    cell_delete_row_button
                );

                $(`#button_delete_row_${row_value}`).on(
                    "click",
                    function () {

                        $(`#row_${row_value}`).remove();
                    }
                )

                $("#grocery_table").data("row_value",row_value);
            }
        )
    }
)

$(document).ready(

    function() {

        $("#google_form").on(
            "submit",
            function() {

                const rxChecks = [/^https:\/\/script.google.com\/macros\/s\//,/.\/exec/],
                word = $("#google_form").attr("action");
                result = rxChecks.every((rx) => rx.test(word));

                if (!result) {
                    return false;
                }
                else {

                    $("#input_n_rows").val(Number($('#grocery_table tr').length));

                    for (let i = 0; i < Number($('#grocery_table tr').length); i++) {

                        $("#div_items").append(`<input type="text" name="items[]" value="${$('#grocery_table tr').eq(i).find('[id^="input_item_"]').val()}">`);
                        $("#div_categories").append(`<input type="text" name="categories[]" value="${$('#grocery_table tr').eq(i).find('[id^="input_category_"]').val()}">`);
                        $("#div_prices").append(`<input type="number" step="any" name="prices[]" value="${$('#grocery_table tr').eq(i).find('[id^="input_price_"]').val()}">`);
                    }

                    return true;
                }
            }
        );
    }
)