const API_URL =
  "http://localhost:5000/api";


// =========================================================
// EXPORT VEHICLES TO CSV
// =========================================================

export const exportVehiclesToCSV = (
  vehicles = []
) => {

  if (!vehicles.length) {

    alert(
      "There are no vehicles to export."
    );

    return;

  }


  const headers = [

    "id",
    "ownerName",
    "phone",
    "vehicleType",
    "vehicleNumber",
    "address",
    "registrationDate",
    "status"

  ];


  const escapeCSV = (value) => {

    const stringValue =
      String(value ?? "");


    if (
      stringValue.includes(",") ||
      stringValue.includes('"') ||
      stringValue.includes("\n")
    ) {

      return `"${stringValue.replace(
        /"/g,
        '""'
      )}"`;

    }

    return stringValue;

  };


  const rows =
    vehicles.map(
      (vehicle) =>

        headers.map(
          (header) =>
            escapeCSV(
              vehicle[header]
            )
        ).join(",")

    );


  const csvContent = [

    headers.join(","),

    ...rows

  ].join("\n");


  const blob =
    new Blob(
      [csvContent],
      {
        type:
          "text/csv;charset=utf-8;"
      }
    );


  const url =
    URL.createObjectURL(blob);


  const link =
    document.createElement("a");


  link.href = url;

  link.download =
    `vehicles_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;


  document.body.appendChild(
    link
  );

  link.click();

  document.body.removeChild(
    link
  );


  URL.revokeObjectURL(
    url
  );

};


// =========================================================
// PARSE CSV LINE
// =========================================================

const parseCSVLine = (line) => {

  const values = [];

  let current = "";

  let insideQuotes = false;


  for (
    let i = 0;
    i < line.length;
    i++
  ) {

    const char =
      line[i];


    if (char === '"') {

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

      values.push(
        current.trim()
      );

      current = "";

    }

    else {

      current += char;

    }

  }


  values.push(
    current.trim()
  );


  return values;

};


// =========================================================
// IMPORT CSV
// =========================================================

export const importVehiclesFromCSV = async (
  file,
  existingVehicles = []
) => {

  if (!file) {

    throw new Error(
      "Please select a CSV file."
    );

  }


  const text =
    await file.text();


  const lines =
    text
      .split(/\r?\n/)
      .filter(
        (line) =>
          line.trim() !== ""
      );


  if (lines.length < 2) {

    throw new Error(
      "CSV file is empty or contains no vehicle records."
    );

  }


  const headers =
    parseCSVLine(
      lines[0]
    ).map(
      (header) =>
        header
          .trim()
          .replace(/^"|"$/g, "")
    );


  const requiredHeaders = [

    "ownerName",
    "phone",
    "vehicleType",
    "vehicleNumber",
    "address",
    "registrationDate",
    "status"

  ];


  const missingHeaders =
    requiredHeaders.filter(
      (header) =>
        !headers.includes(header)
    );


  if (missingHeaders.length > 0) {

    throw new Error(

      `Missing CSV columns: ${missingHeaders.join(
        ", "
      )}`

    );

  }


  const importedVehicles = [];

  let skipped = 0;


  // Existing vehicle numbers

  const existingNumbers =
    new Set(

      existingVehicles.map(
        (vehicle) =>

          String(
            vehicle.vehicleNumber || ""
          )
            .trim()
            .toUpperCase()

      )

    );


  // =======================================================
  // PROCESS ROWS
  // =======================================================

  for (
    let i = 1;
    i < lines.length;
    i++
  ) {

    const values =
      parseCSVLine(
        lines[i]
      );


    const row = {};


    headers.forEach(
      (header, index) => {

        row[header] =
          values[index] || "";

      }
    );


    const ownerName =
      String(
        row.ownerName || ""
      ).trim();


    const phone =
      String(
        row.phone || ""
      ).trim();


    const vehicleNumber =
      String(
        row.vehicleNumber || ""
      )
        .trim()
        .toUpperCase();


    const address =
      String(
        row.address || ""
      ).trim();


    if (
      !ownerName ||
      !phone ||
      !vehicleNumber ||
      !address
    ) {

      skipped++;

      continue;

    }


    if (
      !/^[0-9]{10}$/.test(phone)
    ) {

      skipped++;

      continue;

    }


    // Duplicate inside existing backend data

    if (
      existingNumbers.has(
        vehicleNumber
      )
    ) {

      skipped++;

      continue;

    }


    // Duplicate inside CSV

    const duplicateInImport =
      importedVehicles.some(
        (vehicle) =>

          String(
            vehicle.vehicleNumber
          )
            .trim()
            .toUpperCase() ===
          vehicleNumber

      );


    if (duplicateInImport) {

      skipped++;

      continue;

    }


    importedVehicles.push({

      ownerName,

      phone,

      vehicleType:
        row.vehicleType || "Car",

      vehicleNumber,

      address,

      registrationDate:
        row.registrationDate || "",

      status:
        row.status || "Active"

    });

  }


  // =======================================================
  // NO NEW VEHICLES
  // =======================================================

  if (
    importedVehicles.length === 0
  ) {

    return {

      imported: [],

      skipped,

      total:
        lines.length - 1

    };

  }


  // =======================================================
  // SEND EACH VEHICLE TO BACKEND
  // =======================================================

  const successfullyImported = [];


  for (
    const vehicle of importedVehicles
  ) {

    try {

      const response =
        await fetch(
          `${API_URL}/vehicles`,
          {

            method: "POST",

            headers: {

              "Content-Type":
                "application/json"

            },

            body:
              JSON.stringify(
                vehicle
              )

          }
        );


      const data =
        await response.json();


      if (
        !response.ok ||
        !data.success
      ) {

        skipped++;

        continue;

      }


      successfullyImported.push(
        data.vehicle
      );

    }

    catch (error) {

      console.error(
        "CSV vehicle import error:",
        error
      );

      skipped++;

    }

  }


  return {

    imported:
      successfullyImported,

    skipped,

    total:
      lines.length - 1

  };

};