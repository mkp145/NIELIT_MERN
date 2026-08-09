const Library =
    require("../models/libraryModel");


// =====================================================
// GET LIBRARY RECORDS FOR STUDENT
// =====================================================

const getLibrary = async (req, res) => {

    try {

        const {
            userId
        } = req.params;


        const books =
            await Library.find({
                userId: userId
            })
            .sort({
                issueDate: -1
            });


        res.status(200).json({

            success: true,

            books

        });

    } catch (err) {

        console.log(
            "Get Library Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to load library records"

        });

    }

};


// =====================================================
// ADD LIBRARY RECORD
// =====================================================

const addLibraryRecord = async (req, res) => {

    try {

        const {

            userId,
            bookTitle,
            author,
            isbn,
            issueDate,
            dueDate

        } = req.body;


        if (
            !userId ||
            !bookTitle ||
            !issueDate ||
            !dueDate
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "User ID, book title, issue date and due date are required"

            });

        }


        const book =
            await Library.create({

                userId,

                bookTitle,

                author,

                isbn,

                issueDate,

                dueDate

            });


        res.status(201).json({

            success: true,

            message:
                "Book issued successfully",

            book

        });

    } catch (err) {

        console.log(
            "Add Library Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to issue book"

        });

    }

};


// =====================================================
// RETURN BOOK
// =====================================================

const returnBook = async (req, res) => {

    try {

        const book =
            await Library.findByIdAndUpdate(

                req.params.id,

                {
                    returnDate: new Date(),
                    status: "returned"
                },

                {
                    new: true
                }

            );


        if (!book) {

            return res.status(404).json({

                success: false,

                message:
                    "Library record not found"

            });

        }


        res.status(200).json({

            success: true,

            message:
                "Book returned successfully",

            book

        });

    } catch (err) {

        console.log(
            "Return Book Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to return book"

        });

    }

};


// =====================================================
// DELETE LIBRARY RECORD
// =====================================================

const deleteLibraryRecord = async (req, res) => {

    try {

        const book =
            await Library.findByIdAndDelete(
                req.params.id
            );


        if (!book) {

            return res.status(404).json({

                success: false,

                message:
                    "Library record not found"

            });

        }


        res.status(200).json({

            success: true,

            message:
                "Library record deleted successfully"

        });

    } catch (err) {

        console.log(
            "Delete Library Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to delete library record"

        });

    }

};


// =====================================================
// EXPORT
// =====================================================

module.exports = {

    getLibrary,

    addLibraryRecord,

    returnBook,

    deleteLibraryRecord

};