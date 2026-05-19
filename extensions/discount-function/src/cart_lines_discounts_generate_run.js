/**
 * @param {RunInput} input
 * @returns {CartLinesDiscountsGenerateRunResult}
 */
export function cartLinesDiscountsGenerateRun(input) {
  try {

    const targets = [];

    let quantity = 0;

    for (const line of input.cart.lines) {

      quantity += line.quantity;

      targets.push({
        cartLine: {
          id: line.id
        }
      });

    }
    // APPLY ONLY IF 3 ITEMS
    if (quantity === 3) {
      return {
        operations: [
          {
            productDiscountsAdd: {

              selectionStrategy: "FIRST",

              candidates: [
                {

                  targets,

                  value: {
                    percentage: {
                      value: 20
                    }
                  },

                  message:
                    "20% Bundle Discount"

                }
              ]
            }
          }
        ]
      };
    }

    return {
      operations: []
    };

  } catch (error) {

    return {
      operations: []
    };

  }

}