// =========================================================
// CSV EXPORT
// =========================================================

export const exportVehiclesToCSV = (vehicles) => {

  try {

    // Check data
    if (!Array.isArray(vehicles)) {
      alert("Vehicle data is not available.");
      return;
    }

    if (vehicles.length === 0) {
      alert("There are no vehicles to export.");
      return;
    }


    // CSV headers
    const headers = [
      "Owner Name",
      "Phone",
      "Address",
      "Vehicle Type",
      "Vehicle Number",
      "Registration Date",
      "Status"
    ];


    // Escape CSV values
    const escapeCSV = (value) => {

      if (
        value === null ||
        value === undefined
      ) {
        return "";
      }

      const text = String(value);

      if (
        text.includes(",") ||
        text.includes('"') ||
        text.includes("\n") ||
        text.includes("\r")
      ) {

        return `"${text.replace(
          /"/g,
          '""'
        )}"`;

      }

      return text;
    };


    // Create rows
    const rows = vehicles.map(
      (vehicle) => [

        escapeCSV(
          vehicle.ownerName
        ),

        escapeCSV(
          vehicle.phone
        ),

        escapeCSV(
          vehicle.address
        ),

        escapeCSV(
          vehicle.vehicleType
        ),

        escapeCSV(
          vehicle.vehicleNumber
        ),

        escapeCSV(
          vehicle.registrationDate
        ),

        escapeCSV(
          vehicle.status
        )

      ].join(",")
    );


    // Create CSV
    const csvContent =
      headers.join(",") +
      "\n" +
      rows.join("\n");


    // Create file
    const blob = new Blob(
      [csvContent],
      {
        type:
          "text/csv;charset=utf-8;"
      }
    );


    // Create download URL
    const url =
      window.URL.createObjectURL(
        blob
      );


    // Create temporary link
    const link =
      document.createElement("a");


    link.href = url;

    link.download =
      "vehicle_management_data.csv";


    // Add link to page
    document.body.appendChild(
      link
    );


    // Trigger download
    link.click();


    // Remove link
    document.body.removeChild(
      link
    );


    // Clean URL
    window.URL.revokeObjectURL(
      url
    );


    console.log(
      "CSV exported successfully:",
      vehicles.length,
      "vehicles"
    );

  }

  catch (error) {

    console.error(
      "CSV export error:",
      error
    );

    alert(
      "Export failed. Check the browser console for details."
    );

  }

};



// =========================================================
// CSV IMPORT
// =========================================================

export const importVehiclesFromCSV = (
  file,
  existingVehicles = []
) => {

  return new Promise(
    (resolve, reject) => {

      if (!file) {

        reject(
          new Error(
            "No file selected."
          )
        );

        return;

      }


      const reader =
        new FileReader();


      reader.onload = (event) => {

        try {

          let text =
            event.target.result;


          // Remove Excel BOM
          text =
            text.replace(
              /^\uFEFF/,
              ""
            );


          const lines =
            text
              .split(/\r?\n/)
              .filter(
                (line) =>
                  line.trim() !== ""
              );


          if (lines.length < 2) {

            reject(
              new Error(
                "CSV file contains no vehicle records."
              )
            );

            return;

          }


          // Parse CSV line
          const parseCSVLine =
            (line) => {

              const result = [];

              let current = "";

              let insideQuotes =
                false;


              for (
                let i = 0;
                i < line.length;
                i++
              ) {

                const char =
                  line[i];


                if (
                  char === '"'
                ) {

                  if (
                    insideQuotes &&
                    line[i + 1] === '"'
                  ) {

                    current += '"';

                    i++;

                  }

                  else {

                    insideQuotes =
                      !insideQuotes;

                  }

                }

                else if (
                  char === "," &&
                  !insideQuotes
                ) {

                  result.push(
                    current.trim()
                  );

                  current = "";

                }

                else {

                  current += char;

                }

              }


              result.push(
                current.trim()
              );


              return result;

            };


          // Headers
          const headers =
            parseCSVLine(
              lines[0]
            );


          const requiredHeaders = [

            "Owner Name",
            "Phone",
            "Address",
            "Vehicle Type",
            "Vehicle Number",
            "Registration Date",
            "Status"

          ];


          const missingHeaders =
            requiredHeaders.filter(
              (header) =>
                !headers.includes(
                  header
                )
            );


          if (
            missingHeaders.length > 0
          ) {

            reject(
              new Error(
                "Missing CSV columns: " +
                missingHeaders.join(", ")
              )
            );

            return;

          }


          // Convert rows
          const importedVehicles =
            lines
              .slice(1)
              .map(
                (line, index) => {

                  const values =
                    parseCSVLine(line);


                  const row = {};


                  headers.forEach(
                    (header, i) => {

                      row[header] =
                        values[i] || "";

                    }
                  );


                  return {

                    id:
                      Date.now() +
                      index +
                      Math.random(),

                    ownerName:
                      row[
                        "Owner Name"
                      ],

                    phone:
                      row["Phone"],

                    address:
                      row["Address"],

                    vehicleType:
                      row[
                        "Vehicle Type"
                      ],

                    vehicleNumber:
                      row[
                        "Vehicle Number"
                      ],

                    registrationDate:
                      row[
                        "Registration Date"
                      ],

                    status:
                      row["Status"] ||
                      "Active"

                  };

                }
              );


          // Existing vehicle numbers
          const existingNumbers =
            new Set(

              existingVehicles.map(
                (vehicle) =>
                  String(
                    vehicle.vehicleNumber ||
                    ""
                  )
                    .toLowerCase()
                    .trim()
              )

            );


          const newVehicles = [];

          let skipped = 0;


          importedVehicles.forEach(
            (vehicle) => {

              const number =
                String(
                  vehicle.vehicleNumber ||
                  ""
                )
                  .toLowerCase()
                  .trim();


              if (
                !number ||
                existingNumbers.has(
                  number
                )
              ) {

                skipped++;

                return;

              }


              existingNumbers.add(
                number
              );


              newVehicles.push(
                vehicle
              );

            }
          );


          resolve({

            imported:
              newVehicles,

            skipped,

            total:
              importedVehicles.length

          });

        }

        catch (error) {

          console.error(
            error
          );

          reject(
            new Error(
              "Unable to process CSV file."
            )
          );

        }

      };


      reader.onerror = () => {

        reject(
          new Error(
            "Unable to read CSV file."
          )
        );

      };


      reader.readAsText(file);

    }
  );

};