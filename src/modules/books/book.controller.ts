import type { RequestHandler } from "express";
import { bookService } from "./book.service";
import { initDB } from "../../config/db";

const createBook: RequestHandler = async (req, res) => {
  try {
    const result = await bookService.createBookIntoDB(req.body);

    res.status(201).json({
      success: true,
      message: "Book Created Successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getAllBooks: RequestHandler = async (req, res) => {
  try {
    const searchQuery = req.query.search;

    if (searchQuery !== undefined && typeof searchQuery !== "string") {
      return res.status(400).json({
        success: false,
        message: "Search  must be string",
      });
    }

    const search = searchQuery?.trim() ?? "";
    const result = await bookService.getAllBooksFromDB(search);

    res.status(200).json({
      success: true,
      message: "Book Retrieved Successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const updateBook: RequestHandler = async (req, res) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "ID  must be string",
      });
    }

    const result = await bookService.updateBookIntoDB(req.body, id);

    res.status(201).json({
      success: true,
      message: "Book Updated Successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const deleteBook: RequestHandler = async (req, res) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "ID  must be string",
      });
    }

    const result = await bookService.deleteBookFromDB(id);

    res.status(201).json({
      success: true,
      message: "Book Deleted Successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const bookController = {
  createBook,
  getAllBooks,
  updateBook,
  deleteBook
};
